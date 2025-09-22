const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

// Post job (placement cell or recruiter)
router.post('/', auth, async (req, res) => {
  const { role, title, description, department, skills_required, stipend, posted_by } = req.body;
  // only allow placement/recruiter roles to post
  if (!['placement','recruiter'].includes(req.user.role)) return res.status(403).json({ error: 'Not allowed' });
  const id = uuidv4();
  await db.query(
    `INSERT INTO jobs(id,title,description,department,skills_required,stipend,posted_by)
     VALUES($1,$2,$3,$4,$5,$6,$7)`,
     [id, title, description, department, skills_required, stipend, req.user.id]
  );
  res.json({ message: 'Job posted' });
});

// List jobs (with basic AI match score)
router.get('/', auth, async (req, res) => {
  const jobs = (await db.query('SELECT * FROM jobs')).rows;
  // if student, compute simple match score using skills intersection
  if (req.user.role === 'student') {
    const st = (await db.query('SELECT skills FROM students WHERE user_id=$1', [req.user.id])).rows[0];
    const studentSkills = st ? st.skills.split(',').map(s => s.trim().toLowerCase()) : [];
    const jobsWithScore = jobs.map(j => {
      const jobSkills = j.skills_required ? j.skills_required.split(',').map(s => s.trim().toLowerCase()) : [];
      const common = jobSkills.filter(s => studentSkills.includes(s));
      const score = Math.round((common.length / Math.max(jobSkills.length,1)) * 100);
      return { ...j, matchScore: score };
    }).sort((a,b)=>b.matchScore - a.matchScore);
    return res.json(jobsWithScore);
  }
  res.json(jobs);
});

module.exports = router;