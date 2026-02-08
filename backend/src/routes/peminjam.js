const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');

router.get('/dashboard', auth, role('peminjam'), (req, res) => {
  req.db.query('SELECT * FROM alat', (err, data) => {
    res.render('peminjam/dashboard', { data });
  });
});

router.get('/pinjam/:id', auth, role('peminjam'), (req, res) => {
  req.db.query(
    'INSERT INTO peminjaman (user_id, tanggal_pinjam, status) VALUES (?, CURDATE(), "menunggu")',
    [req.session.user.id],
    () => res.redirect('/peminjam/dashboard')
  );
});

module.exports = router;