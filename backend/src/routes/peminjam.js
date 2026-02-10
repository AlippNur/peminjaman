const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const peminjamanController = require('../controllers/peminjamanController');
const alatController = require('../controllers/alatController');

router.get('/dashboard', auth, role('peminjam'), (req, res) => {
  res.json({ message: 'Welcome Peminjam', user: req.user });
});

// Lihat daftar alat yang bisa dipinjam
router.get('/alat', auth, role('peminjam'), alatController.index);

// Ajukan peminjaman
router.post('/pinjam', auth, role('peminjam'), peminjamanController.apply);

// Riwayat peminjaman
router.get('/riwayat/:id', auth, role('peminjam'), peminjamanController.history);

module.exports = router;