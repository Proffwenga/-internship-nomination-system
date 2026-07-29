const express = require('express');
const router = express.Router();
const ExcelJS = require('exceljs');
const pool = require('../db');
const { requireRole } = require('../auth');

function toCsv(rows) {
  return rows.map(r => r.map(v => {
    v = (v === undefined || v === null) ? '' : String(v);
    return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }).join(',')).join('\r\n');
}

async function resolveCohortId(req) {
  if (req.query.cohortId === 'all') return null;
  if (req.query.cohortId) return Number(req.query.cohortId);
  const r = await pool.query('SELECT id FROM cohorts WHERE is_active = true ORDER BY id DESC LIMIT 1');
  return r.rows.length ? r.rows[0].id : null;
}

const STUDENTS_HEADER = ['Institution', 'Full Name', 'Gender', 'National ID', 'Phone', 'Email', 'Year of Study',
  'Course', 'Department', 'Area of Interest', 'Vernacular', 'Vernacular Language', 'Has CV', 'Status'];

async function getStudentsRows(req) {
  const cohortId = await resolveCohortId(req);
  const { rows } = await pool.query(`
    SELECT i.name AS institution, s.full_name, s.gender, s.national_id, s.phone, s.email,
           s.year_of_study, s.course, s.department, s.area_of_interest, s.vernacular,
           s.vernacular_language, (s.cv_data IS NOT NULL) AS has_cv, s.interview_outcome
    FROM students s JOIN institutions i ON i.id = s.institution_id
    ${cohortId ? 'WHERE i.cohort_id = $1' : ''}
    ORDER BY i.name ASC, s.full_name ASC
  `, cohortId ? [cohortId] : []);
  const body = rows.map(r => [r.institution, r.full_name, r.gender, r.national_id, r.phone, r.email,
    r.year_of_study, r.course, r.department, r.area_of_interest, r.vernacular ? 'Yes' : 'No',
    r.vernacular_language, r.has_cv ? 'Yes' : 'No', r.interview_outcome]);
  return body;
}

const INSTITUTIONS_HEADER = ['Institution', 'Officer Name', 'Officer Email', 'Officer Phone',
  'Dean/HOD Name', 'Dean/HOD Title', 'Dean/HOD Phone', 'Dean/HOD Email', 'Interview Status',
  'Submitted At', 'Students Nominated', 'Vernacular Nominated', 'Max 10 Compliant', 'Min 4 Vernacular Compliant'];

async function getInstitutionsRows(req) {
  const cohortId = await resolveCohortId(req);
  const { rows } = await pool.query(`
    SELECT i.name, i.officer_name, i.officer_email, i.officer_phone,
           i.hod_name, i.hod_title, i.hod_phone, i.hod_email,
           i.interview_status, i.submitted_at,
           COUNT(s.id)::int AS students_count,
           SUM(CASE WHEN s.vernacular THEN 1 ELSE 0 END)::int AS vernacular_count
    FROM institutions i LEFT JOIN students s ON s.institution_id = i.id
    ${cohortId ? 'WHERE i.cohort_id = $1' : ''}
    GROUP BY i.id, i.name, i.officer_name, i.officer_email, i.officer_phone,
             i.hod_name, i.hod_title, i.hod_phone, i.hod_email,
             i.interview_status, i.submitted_at
    ORDER BY i.name ASC
  `, cohortId ? [cohortId] : []);
  return rows.map(r => {
    const vc = r.vernacular_count || 0;
    return [r.name, r.officer_name, r.officer_email, r.officer_phone,
      r.hod_name, r.hod_title, r.hod_phone, r.hod_email,
      r.interview_status, r.submitted_at, r.students_count, vc,
      r.students_count <= 10 ? 'Yes' : 'No', vc >= 4 ? 'Yes' : 'No'];
  });
}

async function sendXlsx(res, filename, sheetName, header, body) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(sheetName);
  sheet.addRow(header);
  sheet.getRow(1).font = { bold: true };
  body.forEach(row => sheet.addRow(row));
  sheet.columns.forEach(col => { col.width = 18; });
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  await workbook.xlsx.write(res);
  res.end();
}

// Defaults to the active cohort; pass ?cohortId=N for a past intake, or
// ?cohortId=all to export everything regardless of cohort.
router.get('/export/students.csv', requireRole('hr', 'admin'), async (req, res) => {
  const body = await getStudentsRows(req);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="master_nominations.csv"');
  res.send(toCsv([STUDENTS_HEADER, ...body]));
});

router.get('/export/students.xlsx', requireRole('hr', 'admin'), async (req, res) => {
  const body = await getStudentsRows(req);
  await sendXlsx(res, 'master_nominations.xlsx', 'Students', STUDENTS_HEADER, body);
});

router.get('/export/institutions.csv', requireRole('hr', 'admin'), async (req, res) => {
  const body = await getInstitutionsRows(req);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="institution_summary.csv"');
  res.send(toCsv([INSTITUTIONS_HEADER, ...body]));
});

router.get('/export/institutions.xlsx', requireRole('hr', 'admin'), async (req, res) => {
  const body = await getInstitutionsRows(req);
  await sendXlsx(res, 'institution_summary.xlsx', 'Institutions', INSTITUTIONS_HEADER, body);
});

module.exports = router;
