const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');

router.get('/dashboard', auth, role('petugas'), (req, res) => {
  req.db.query(
    "SELECT * FROM peminjaman WHERE status='menunggu'",
    (err, data) => {
      res.render('petugas/dashboard', { data });
    }
  );
});

router.get('/setujui/:id', auth, role('petugas'), (req, res) => {
  req.db.query(
    "UPDATE peminjaman SET status='disetujui' WHERE id=?",
    [req.params.id],
    () => res.redirect('/petugas/dashboard')
  );
});

module.exports = router;
