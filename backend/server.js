const express = require('express');
require('dotenv').config();
const app = express();
const cors = require('cors');
const db = require('./db');

app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/student', require('./routes/students'));
app.use('/jobs', require('./routes/jobs'));
app.use('/app', require('./routes/applications'));
app.use('/cert', require('./routes/certificates'));

// Health
app.get('/', (req,res)=>res.send('CampusFuture API running'));

// Create tables if not exist (simple)
async function init() {
  await db.query(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT,
    department TEXT
  );
  CREATE TABLE IF NOT EXISTS students (
    user_id TEXT PRIMARY KEY REFERENCES users(id),
    fullname TEXT, department TEXT, cgpa NUMERIC, skills TEXT, resume_link TEXT
  );
  CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY, title TEXT, description TEXT, department TEXT, skills_required TEXT, stipend TEXT, posted_by TEXT
  );
  CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY, job_id TEXT REFERENCES jobs(id), student_id TEXT REFERENCES users(id), status TEXT, applied_at TIMESTAMP, decision_by TEXT, decision_at TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS certificates (
    id TEXT PRIMARY KEY, student_id TEXT REFERENCES users(id), title TEXT, description TEXT, issued_by TEXT, issued_at TIMESTAMP, verify_link TEXT, qr_data TEXT
  );
  `);
}
init().then(()=> console.log('DB ready')).catch(console.error);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));