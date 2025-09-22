const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

// Apply to a job
router.post('/apply', auth, async (req, res) => {
  const { jobId } = req.body;
  if (req.user.role !== 'student') return res.status(403).json({ error: 'Only students apply' });
  const id = uuidv4();
  await db.query('INSERT INTO applications(id,job_id,student_id,status,applied_at) VALUES($1,$2,$3,$4,NOW())',
    [id, jobId, req.user.id, 'PENDING']);
  res.json({ message: 'Applied' });
});

// Placement cell or mentor approves/rejects
router.post('/decision', auth, async (req, res) => {
  const { applicationId, decision } = req.body; // decision: APPROVED/REJECTED
  // allow placement cells or mentors
  if (!['placement','mentor','recruiter'].includes(req.user.role)) return res.status(403).json({ error: 'Not allowed' });
  await db.query('UPDATE applications SET status=$1, decision_by=$2, decision_at=NOW() WHERE id=$3', [decision, req.user.id, applicationId]);
  res.json({ message: 'Decision recorded' });
});

// List applications (student / placement)
router.get('/', auth, async (req, res) => {
  if (req.user.role === 'student') {
    const r = await db.query('SELECT a.*, j.title FROM applications a JOIN jobs j ON a.job_id=j.id WHERE a.student_id=$1', [req.user.id]);
    return res.json(r.rows);
  } else {
    // placement/recruiter: list all
    const r = await db.query('SELECT a.*, j.title, u.name as student_name FROM applications a JOIN jobs j ON a.job_id=j.id JOIN users u ON a.student_id=u.id');
    return res.json(r.rows);
  }
});

module.exports = router;