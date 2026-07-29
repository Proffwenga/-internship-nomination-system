const express = require('express');
const router = express.Router();
const pool = require('../db');
const DEPARTMENTS = require('../departments');
const VERNACULAR = require('../vernacular');

router.get('/meta', async (req, res) => {
  const { rows } = await pool.query(
    'SELECT name, nomination_deadline, interview_date FROM cohorts WHERE is_active = true ORDER BY id DESC LIMIT 1'
  );
  const active = rows[0];
  res.json({
    deadline: active ? active.nomination_deadline : null,
    interviewDate: active ? active.interview_date : null,
    cohort: active ? active.name : null,
    maxStudents: 10,
    minVernacular: 4,
    maxCvSizeMb: Number(process.env.MAX_CV_SIZE_MB || 5),
    departments: DEPARTMENTS,
    vernacularRules: VERNACULAR,
    environment: process.env.APP_ENV || 'production',
  });
});

module.exports = router;
