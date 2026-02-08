const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/dashboard', auth, (req, res) => {
  if (req.session.user.role !== 'admin') {
    return res.status(403).json({ message: 'Akses ditolak' });
  }

  res.json({
    message: 'Welcome Admin',
    user: req.session.user
  });
});

module.exports = router;
