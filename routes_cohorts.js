const express = require('express');
const router = express.Router();
const pool = require('../db');
const { requireRole } = require('../auth');

// List all cohorts, most recent first. HR/admin only.
router.get('/cohorts', requireRole('hr', 'admin'), async (req, res) => {
  const { rows } = await pool.query(
    'SELECT id, name, nomination_deadline, interview_date, is_active, created_at FROM cohorts ORDER BY id DESC'
  );
  res.json(rows);
});

// Create a new cohort. Admin only. Does not automatically activate it —
// call PATCH /cohorts/:id/activate once you're ready to open it for
// nominations, so there's always a deliberate switch-over rather than two
// cohorts silently overlapping.
router.post('/cohorts', requireRole('admin'), async (req, res) => {
  const { name, nominationDeadline, interviewDate } = req.body || {};
  if (!name || !nominationDeadline || !interviewDate) {
    return res.status(400).json({ error: 'Name, nomination deadline, and interview date are all required.' });
  }
  try {
    const { rows } = await pool.query(
      `INSERT INTO cohorts (name, nomination_deadline, interview_date, is_active)
       VALUES ($1, $2, $3, false) RETURNING id`,
      [name, nominationDeadline, interviewDate]
    );
    res.json({ ok: true, id: rows[0].id });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ error: 'A cohort with that name already exists.' });
    }
    throw err;
  }
});

// Edit an existing cohort's name/dates. Admin only. Does not change which
// cohort is active — use PATCH /cohorts/:id/activate for that.
router.patch('/cohorts/:id', requireRole('admin'), async (req, res) => {
  const { name, nominationDeadline, interviewDate } = req.body || {};
  if (!name || !nominationDeadline || !interviewDate) {
    return res.status(400).json({ error: 'Name, nomination deadline, and interview date are all required.' });
  }
  try {
    const { rowCount } = await pool.query(
      'UPDATE cohorts SET name=$1, nomination_deadline=$2, interview_date=$3 WHERE id=$4',
      [name, nominationDeadline, interviewDate, req.params.id]
    );
    if (rowCount === 0) return res.status(404).json({ error: 'Cohort not found.' });
    res.json({ ok: true });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ error: 'A cohort with that name already exists.' });
    }
    throw err;
  }
});

// Make this cohort the active one (the one facilitators submit into and HR
// sees by default), deactivating whichever cohort was active before. Admin
// only, since this is the "switch over to the next intake" moment.
router.patch('/cohorts/:id/activate', requireRole('admin'), async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('UPDATE cohorts SET is_active = false WHERE is_active = true');
    const { rowCount } = await client.query('UPDATE cohorts SET is_active = true WHERE id = $1', [req.params.id]);
    if (rowCount === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Cohort not found.' });
    }
    await client.query('COMMIT');
    res.json({ ok: true });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
});

module.exports = router;
