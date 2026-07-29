const express = require('express');
const router = express.Router();
const PDFDocument = require('pdfkit');
const pool = require('../db');
const { requireRole } = require('../auth');
const { sendInterviewInviteEmail, sendOfferEmail, sendDeclinedEmail } = require('../mailer');

const STAGES = ['Applied', 'Shortlisted', 'Interviewed', 'Offered', 'Accepted', 'Declined', 'Placed'];

// Full master list of nominated students, scoped to a cohort. HR/admin only.
// Defaults to the active cohort; pass ?cohortId=N for a past intake, or
// ?cohortId=all to see everything regardless of cohort.
router.get('/students', requireRole('hr', 'admin'), async (req, res) => {
  const params = [];
  let cohortFilter = '';
  if (req.query.cohortId !== 'all') {
    let cohortId = req.query.cohortId ? Number(req.query.cohortId) : null;
    if (!cohortId) {
      const active = await pool.query('SELECT id FROM cohorts WHERE is_active = true ORDER BY id DESC LIMIT 1');
      cohortId = active.rows.length ? active.rows[0].id : null;
    }
    if (cohortId) {
      cohortFilter = 'WHERE i.cohort_id = $1';
      params.push(cohortId);
    }
  }
  const { rows } = await pool.query(`
    SELECT s.id, s.full_name, s.gender, s.national_id, s.phone, s.email, s.year_of_study,
           s.course, s.department, s.area_of_interest, s.vernacular, s.vernacular_language, s.interview_outcome,
           s.interview_datetime, s.interview_venue, s.interview_panel, s.offer_sent_at,
           (s.cv_data IS NOT NULL) AS has_cv, s.cv_filename,
           i.id AS institution_id, i.name AS institution_name, i.cohort_id
    FROM students s
    JOIN institutions i ON i.id = s.institution_id
    ${cohortFilter}
    ORDER BY i.name ASC, s.full_name ASC
  `, params);
  res.json(rows);
});

// Update a student's status. HR/admin only. Moving to "Offered" or "Declined"
// automatically emails the student (best-effort — a failed email never blocks
// the status change itself). Re-saving the same status does not re-send.
router.patch('/students/:id', requireRole('hr', 'admin'), async (req, res) => {
  const { interviewOutcome } = req.body || {};
  if (!STAGES.includes(interviewOutcome)) {
    return res.status(400).json({ error: `Status must be one of: ${STAGES.join(', ')}` });
  }
  const before = await pool.query(
    `SELECT s.*, i.name AS institution_name FROM students s
     JOIN institutions i ON i.id = s.institution_id WHERE s.id = $1`, [req.params.id]
  );
  if (!before.rows.length) return res.status(404).json({ error: 'Student not found.' });
  const student = before.rows[0];
  const changed = student.interview_outcome !== interviewOutcome;

  const result = await pool.query(
    'UPDATE students SET interview_outcome=$1 WHERE id=$2 RETURNING offer_sent_at',
    [interviewOutcome, req.params.id]
  );

  if (changed) {
    try {
      if (interviewOutcome === 'Offered') {
        await sendOfferEmail(student);
        await pool.query('UPDATE students SET offer_sent_at = now() WHERE id = $1', [req.params.id]);
      } else if (interviewOutcome === 'Declined') {
        await sendDeclinedEmail(student);
      }
    } catch (err) {
      console.error('Status-change email failed (status was still saved):', err.message);
    }
  }

  res.json({ ok: true });
});

// Set (or clear) a student's interview date/time, venue, and panel. HR/admin
// only. Emails the student their interview invite when a date/time is set.
router.patch('/students/:id/schedule-interview', requireRole('hr', 'admin'), async (req, res) => {
  const { interviewDatetime, interviewVenue, interviewPanel } = req.body || {};
  const { rows } = await pool.query(
    `UPDATE students SET interview_datetime=$1, interview_venue=$2, interview_panel=$3
     WHERE id=$4 RETURNING *`,
    [interviewDatetime || null, interviewVenue || null, interviewPanel || null, req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Student not found.' });
  if (interviewDatetime) {
    try {
      await sendInterviewInviteEmail(rows[0]);
    } catch (err) {
      console.error('Interview invite email failed (schedule was still saved):', err.message);
    }
  }
  res.json({ ok: true });
});

// Generate a downloadable offer letter (PDF) for a student. HR/admin only.
// Accepts either an Authorization header or a "?token=" query string, same
// as the CV download, so it can be used as a plain link.
router.get('/students/:id/offer-letter', requireRole('hr', 'admin'), async (req, res) => {
  const { rows } = await pool.query(`
    SELECT s.full_name, s.department, s.area_of_interest, i.name AS institution_name,
           c.name AS cohort_name, c.nomination_deadline, c.interview_date
    FROM students s
    JOIN institutions i ON i.id = s.institution_id
    LEFT JOIN cohorts c ON c.id = i.cohort_id
    WHERE s.id = $1
  `, [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Student not found.' });
  const s = rows[0];

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="Offer Letter - ${s.full_name.replace(/"/g, '')}.pdf"`);

  const doc = new PDFDocument({ margin: 60 });
  doc.pipe(res);

  doc.fontSize(18).text('Royal Media Services Limited', { align: 'center' });
  doc.fontSize(12).fillColor('#666').text('Internship Offer Letter', { align: 'center' });
  doc.moveDown(2);
  doc.fillColor('#000').fontSize(11);
  doc.text(`Date: ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}`);
  doc.moveDown();
  doc.text(`Dear ${s.full_name},`);
  doc.moveDown();
  doc.text(
    `We are pleased to offer you a place on the Royal Media Services internship programme` +
    (s.cohort_name ? `, ${s.cohort_name} intake,` : '') +
    (s.department ? ` in our ${s.department} department` : '') +
    (s.area_of_interest ? ` (${s.area_of_interest})` : '') +
    `, nominated through ${s.institution_name}.`,
    { align: 'justify' }
  );
  doc.moveDown();
  doc.text(
    'This internship is unpaid and full-time for the duration of the programme. Please confirm ' +
    'your acceptance of this offer with your placement officer and HR as soon as possible.',
    { align: 'justify' }
  );
  doc.moveDown(2);
  doc.text('We look forward to welcoming you.');
  doc.moveDown(2);
  doc.text('Royal Media Services Limited');
  doc.text('HR & Administration');

  doc.end();
});

// Download a student's CV. HR/admin only. Accepts either an Authorization
// header or a "?token=" query string so it can be used as a plain link.
router.get('/students/:id/cv', requireRole('hr', 'admin'), async (req, res) => {
  const { rows } = await pool.query(
    'SELECT cv_filename, cv_mimetype, cv_data FROM students WHERE id=$1', [req.params.id]
  );
  if (!rows.length || !rows[0].cv_data) {
    return res.status(404).json({ error: 'No CV on file for this student.' });
  }
  const { cv_filename, cv_mimetype, cv_data } = rows[0];
  res.setHeader('Content-Type', cv_mimetype || 'application/octet-stream');
  res.setHeader('Content-Disposition', `attachment; filename="${(cv_filename || 'cv').replace(/"/g,'')}"`);
  res.send(cv_data);
});

module.exports = router;
