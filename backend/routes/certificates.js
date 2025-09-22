const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// Issue certificate (mentor/placement)
router.post('/issue', auth, async (req, res) => {
  const { studentId, title, description } = req.body;
  if (!['placement','mentor','faculty'].includes(req.user.role)) return res.status(403).json({ error: 'Not allowed' });
  const certId = uuidv4();
  await db.query('INSERT INTO certificates(id,student_id,title,description,issued_by,issued_at) VALUES($1,$2,$3,$4,$5,NOW())',
    [certId, studentId, title, description, req.user.id]);
  // generate a verification link that points to server endpoint
  const verifyLink = `${process.env.BASE_URL}/cert/verify/${certId}`;
  const qrDataUrl = await QRCode.toDataURL(verifyLink);
  // Save qr link in DB
  await db.query('UPDATE certificates SET verify_link=$1, qr_data=$2 WHERE id=$3', [verifyLink, qrDataUrl, certId]);
  res.json({ certId, verifyLink, qrDataUrl });
});

// Verify certificate (public endpoint)
router.get('/verify/:id', async (req, res) => {
  const { id } = req.params;
  const r = await db.query('SELECT c.*, u.name as student_name, issuer.name as issued_by_name FROM certificates c JOIN users u ON c.student_id=u.id LEFT JOIN users issuer ON c.issued_by=issuer.id WHERE c.id=$1', [id]);
  if (r.rowCount === 0) return res.status(404).json({ valid: false });
  res.json({ valid: true, certificate: r.rows[0] });
});

module.exports = router;