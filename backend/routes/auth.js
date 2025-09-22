const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// Signup (role: student|placement|recruiter|mentor)
router.post('/signup', async (req, res) => {
  const { name, email, password, role, department } = req.body;
  if (!email || !password || !role) return res.status(400).json({ error: 'Missing fields' });
  const hashed = await bcrypt.hash(password, 10);
  const id = uuidv4();
  await db.query(
    'INSERT INTO users(id,name,email,password,role,department) VALUES($1,$2,$3,$4,$5,$6)',
    [id, name, email, hashed, role, department || null]
  );
  res.json({ message: 'User created' });
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const result = await db.query('SELECT * FROM users WHERE email=$1', [email]);
  if (result.rowCount === 0) return res.status(400).json({ error: 'Invalid credentials' });
  const user = result.rows[0];
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, role: user.role, name: user.name });
});

module.exports = router;