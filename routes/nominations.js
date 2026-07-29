const express = require('express');
const multer = require('multer');
const router = express.Router();
const pool = require('../db');
const { requireRole } = require('../auth');

const MAX_CV_MB = Number(process.env.MAX_CV_SIZE_MB || 5);
const ALLOWED_CV_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_CV_MB * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_CV_TYPES.has(file.mimetype)) {
      return cb(new Error(`"${file.originalname}" is not a PDF or Word document.`));
    }
    cb(null, true);
  },
});

// Submit or update a nomination. Facilitator role only. Officer identity and
// institution name come from the logged-in account, not the form body, so a
// facilitator can only ever submit under their own institution.
router.post('/nominations', requireRole('facilitator'), upload.any(), async (req, res) => {
  const client = await pool.connect();
  try {
    const { studentsJson,
      declarationFinalYear, declarationAvailability, declarationUnpaid, declarationCodeOfConduct,
      hodName, hodTitle, hodPhone, hodEmail } = req.body;
    const officerName = req.user.fullName;
    const institutionName = req.user.institutionName;
    const officerEmail = req.user.email;
    const officerPhone = req.user.phone || '';

    if (!institutionName) {
      return res.status(400).json({ error: 'Your account has no institution on file. Contact HR.' });
    }
    let students;
    try {
      students = JSON.parse(studentsJson || '[]');
    } catch (e) {
      return res.status(400).json({ error: 'Student list was not sent correctly.' });
    }
    students = students.filter(s => s && s.name && s.name.trim());
    if (students.length === 0) {
      return res.status(400).json({ error: 'Add at least one student.' });
    }
    if (students.length > 10) {
      return res.status(400).json({ error: 'A maximum of 10 students may be nominated per institution.' });
    }

    const isYes = v => String(v).toLowerCase() === 'yes' || String(v).toLowerCase() === 'true';

    await client.query('BEGIN');

    const cohortRes = await client.query(
      'SELECT id FROM cohorts WHERE is_active = true ORDER BY id DESC LIMIT 1'
    );
    if (!cohortRes.rows.length) {
      throw new Error('No active cohort is configured. Contact HR.');
    }
    const cohortId = cohortRes.rows[0].id;

    // Scoped by cohort now, not just institution name — the same institution
    // gets a fresh row each cohort instead of overwriting its last intake.
    // Resubmitting within the SAME cohort (e.g. a correction before the
    // deadline) still replaces the previous submission, same as before.
    const existing = await client.query(
      'SELECT id FROM institutions WHERE lower(name) = lower($1) AND cohort_id = $2',
      [institutionName, cohortId]
    );

    let institutionId;
    if (existing.rows.length) {
      institutionId = existing.rows[0].id;
      await client.query(
        `UPDATE institutions SET officer_name=$1, officer_email=$2, officer_phone=$3,
         declaration_final_year=$4, declaration_availability=$5, declaration_unpaid=$6,
         declaration_code_of_conduct=$7, hod_name=$8, hod_title=$9, hod_phone=$10, hod_email=$11,
         updated_at=now() WHERE id=$12`,
        [officerName, officerEmail, officerPhone,
         isYes(declarationFinalYear), isYes(declarationAvailability), isYes(declarationUnpaid),
         isYes(declarationCodeOfConduct), hodName || '', hodTitle || '', hodPhone || '', hodEmail || '',
         institutionId]
      );
      await client.query('DELETE FROM students WHERE institution_id=$1', [institutionId]);
    } else {
      const ins = await client.query(
        `INSERT INTO institutions
         (name, cohort_id, officer_name, officer_email, officer_phone,
          declaration_final_year, declaration_availability, declaration_unpaid, declaration_code_of_conduct,
          hod_name, hod_title, hod_phone, hod_email)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING id`,
        [institutionName, cohortId, officerName, officerEmail, officerPhone,
         isYes(declarationFinalYear), isYes(declarationAvailability), isYes(declarationUnpaid),
         isYes(declarationCodeOfConduct), hodName || '', hodTitle || '', hodPhone || '', hodEmail || '']
      );
      institutionId = ins.rows[0].id;
    }

    const filesByField = {};
    (req.files || []).forEach(f => { filesByField[f.fieldname] = f; });

    for (let i = 0; i < students.length; i++) {
      const s = students[i];
      const file = filesByField[`cv_${i}`];
      await client.query(
        `INSERT INTO students
         (institution_id, full_name, gender, national_id, phone, email, year_of_study,
          department, area_of_interest, course, vernacular, vernacular_language,
          cv_filename, cv_mimetype, cv_data, cv_size_bytes)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
        [institutionId, s.name.trim(), s.gender || '', s.nationalId || '', s.phone || '',
         s.email || '', s.year || '', s.department || '', s.area || '', s.course || '',
         isYes(s.vernacular), s.vernacularLanguage || '',
         file ? file.originalname : null,
         file ? file.mimetype : null,
         file ? file.buffer : null,
         file ? file.size : null]
      );
    }

    await client.query('COMMIT');

    const vernacularCount = students.filter(s => isYes(s.vernacular)).length;
    res.json({
      ok: true,
      institutionId,
      studentsCount: students.length,
      vernacularCount,
      maxCompliant: students.length <= 10,
      vernacularCompliant: vernacularCount >= 4,
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(400).json({ error: err.message || 'Could not save this nomination.' });
  } finally {
    client.release();
  }
});

// List institutions with summary counts, scoped to a cohort. HR/admin only.
// Defaults to the active cohort; pass ?cohortId=N to view a past intake, or
// ?cohortId=all to see everything regardless of cohort.
router.get('/institutions', requireRole('hr', 'admin'), async (req, res) => {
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
    SELECT i.id, i.name, i.cohort_id, i.officer_name, i.officer_email, i.officer_phone,
           i.hod_name, i.hod_title, i.hod_phone, i.hod_email,
           i.interview_status, i.notes, i.submitted_at,
           COUNT(s.id)::int AS students_count,
           SUM(CASE WHEN s.vernacular THEN 1 ELSE 0 END)::int AS vernacular_count,
           SUM(CASE WHEN s.cv_data IS NOT NULL THEN 1 ELSE 0 END)::int AS cv_count
    FROM institutions i
    LEFT JOIN students s ON s.institution_id = i.id
    ${cohortFilter}
    GROUP BY i.id, i.name, i.cohort_id, i.officer_name, i.officer_email, i.officer_phone,
             i.hod_name, i.hod_title, i.hod_phone, i.hod_email,
             i.interview_status, i.notes, i.submitted_at
    ORDER BY i.name ASC
  `, params);
  rows.forEach(r => {
    r.vernacular_count = r.vernacular_count || 0;
    r.cv_count = r.cv_count || 0;
  });
  res.json(rows);
});

// Update interview status / notes for an institution. HR/admin only.
router.patch('/institutions/:id', requireRole('hr', 'admin'), async (req, res) => {
  const { interviewStatus, notes } = req.body || {};
  await pool.query(
    `UPDATE institutions SET
       interview_status = COALESCE($1, interview_status),
       notes = COALESCE($2, notes),
       updated_at = now()
     WHERE id = $3`,
    [interviewStatus || null, notes ?? null, req.params.id]
  );
  res.json({ ok: true });
});

// Remove an institution and its students entirely. HR/admin only.
router.delete('/institutions/:id', requireRole('hr', 'admin'), async (req, res) => {
  await pool.query('DELETE FROM institutions WHERE id=$1', [req.params.id]);
  res.json({ ok: true });
});

module.exports = router;
