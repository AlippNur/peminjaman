const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const peminjamanController = require('../controllers/peminjamanController');

router.get('/dashboard', auth, role('petugas'), (req, res) => {
  res.json({ message: 'Welcome Petugas', user: req.user });
});

// Lihat daftar pengajuan peminjaman
router.get('/peminjaman', auth, role('petugas'), peminjamanController.index);

// Setujui/Tolak peminjaman
router.put('/setujui/:id', auth, role('petugas'), peminjamanController.approve);
router.put('/tolak/:id', auth, role('petugas'), peminjamanController.reject);

module.exports = router;
