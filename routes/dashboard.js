const express = require('express');
const router = express.Router();
const pool = require('../db');
const { requireRole } = require('../auth');
const DEPARTMENTS = require('../departments');

// Defaults to the active cohort; pass ?cohortId=N for a past intake, or
// ?cohortId=all to aggregate across every cohort ever run.
router.get('/dashboard', requireRole('hr', 'admin'), async (req, res) => {
  let cohort = null;
  let cohortId = null;
  if (req.query.cohortId !== 'all') {
    cohortId = req.query.cohortId ? Number(req.query.cohortId) : null;
    if (cohortId) {
      const r = await pool.query('SELECT * FROM cohorts WHERE id = $1', [cohortId]);
      cohort = r.rows[0] || null;
    } else {
      const r = await pool.query('SELECT * FROM cohorts WHERE is_active = true ORDER BY id DESC LIMIT 1');
      cohort = r.rows[0] || null;
    }
    cohortId = cohort ? cohort.id : null;
  }

  const instFilter = cohortId ? 'WHERE i.cohort_id = $1' : '';
  const studFilter = cohortId ? 'WHERE i.cohort_id = $1' : '';
  const params = cohortId ? [cohortId] : [];

  const institutionsCount = await pool.query(
    `SELECT COUNT(*)::int AS n FROM institutions i ${instFilter}`, params
  );
  const studentsCount = await pool.query(
    `SELECT COUNT(*)::int AS n FROM students s JOIN institutions i ON i.id = s.institution_id ${studFilter}`, params
  );
  const vernacularCount = await pool.query(
    `SELECT COUNT(*)::int AS n FROM students s JOIN institutions i ON i.id = s.institution_id
     ${studFilter ? studFilter + ' AND' : 'WHERE'} s.vernacular`, params
  );
  const genderRows = await pool.query(`
    SELECT lower(s.gender) AS g, COUNT(*)::int AS n
    FROM students s JOIN institutions i ON i.id = s.institution_id
    ${studFilter}
    GROUP BY lower(s.gender)
  `, params);
  const deptRows = await pool.query(`
    SELECT s.department, COUNT(*)::int AS n
    FROM students s JOIN institutions i ON i.id = s.institution_id
    ${studFilter}
    GROUP BY s.department
  `, params);
  const perInstitution = await pool.query(`
    SELECT i.id,
           COUNT(s.id)::int AS students_count,
           SUM(CASE WHEN s.vernacular THEN 1 ELSE 0 END)::int AS vernacular_count
    FROM institutions i LEFT JOIN students s ON s.institution_id = i.id
    ${instFilter}
    GROUP BY i.id
  `, params);

  const genderSplit = { male: 0, female: 0 };
  genderRows.rows.forEach(r => {
    if (r.g === 'male') genderSplit.male = r.n;
    if (r.g === 'female') genderSplit.female = r.n;
  });

  const deptMap = {};
  deptRows.rows.forEach(r => { deptMap[r.department] = r.n; });
  const departmentCounts = DEPARTMENTS.map(d => ({ name: d.name, count: deptMap[d.name] || 0 }));
  const recognisedTotal = departmentCounts.reduce((a, d) => a + d.count, 0);
  const otherCount = studentsCount.rows[0].n - recognisedTotal;

  const overLimit = perInstitution.rows.filter(r => r.students_count > 10).length;
  const underVernacular = perInstitution.rows.filter(r => (r.vernacular_count || 0) < 4).length;

  res.json({
    cohortId,
    cohortName: cohort ? cohort.name : 'All cohorts',
    deadline: cohort ? cohort.nomination_deadline : null,
    interviewDate: cohort ? cohort.interview_date : null,
    institutionsCount: institutionsCount.rows[0].n,
    studentsCount: studentsCount.rows[0].n,
    vernacularCount: vernacularCount.rows[0].n,
    genderSplit,
    departmentCounts,
    otherDepartmentCount: otherCount > 0 ? otherCount : 0,
    overLimitInstitutions: overLimit,
    underVernacularInstitutions: underVernacular,
  });
});

module.exports = router;
