const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const alatController = require('../controllers/alatController');

router.get('/dashboard', auth, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Akses ditolak' });
  }
  res.json({ message: 'Welcome Admin', user: req.user });
});

// User CRUD (Admin only)
const userControllers = require('../controllers/userControllers');
router.get('/users', auth, userControllers.index);

// Alat CRUD (Admin only)
router.get('/alat', auth, alatController.index);
router.post('/alat', auth, alatController.store);
router.put('/alat/:id', auth, alatController.update);
router.delete('/alat/:id', auth, alatController.destroy);

// Monitor Peminjaman
const peminjamanController = require('../controllers/peminjamanController');
router.get('/peminjaman', auth, peminjamanController.index);
router.post('/peminjaman', auth, peminjamanController.store);
router.put('/peminjaman/:id', auth, peminjamanController.update);
router.delete('/peminjaman/:id', auth, peminjamanController.destroy);

module.exports = router;
