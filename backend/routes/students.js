const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Save/update student profile
router.post('/profile', auth, async (req, res) => {
  const { id } = req.user;
  const { fullname, department, cgpa, skills, resumeLink } = req.body;
  // upsert pattern
  await db.query(
    `INSERT INTO students(user_id,fullname,department,cgpa,skills,resume_link)
     VALUES($1,$2,$3,$4,$5,$6)
     ON CONFLICT (user_id) DO UPDATE SET fullname=EXCLUDED.fullname, department=EXCLUDED.department, cgpa=EXCLUDED.cgpa, skills=EXCLUDED.skills, resume_link=EXCLUDED.resume_link`,
     [id, fullname, department, cgpa, skills, resumeLink]
  );
  res.json({ message: 'Profile saved' });
});

// Get own profile
router.get('/me', auth, async (req, res) => {
  const { id } = req.user;
  const r = await db.query('SELECT * FROM students WHERE user_id=$1', [id]);
  res.json(r.rows[0] || null);
});

module.exports = router;