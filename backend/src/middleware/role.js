module.exports = (roleYangDiizinkan) => {
  return (req, res, next) => {
    // Pastikan req.user sudah diisi oleh middleware auth.js
    if (!req.user) {
      return res.status(401).json({ message: 'Belum login' });
    }

    if (req.user.role !== roleYangDiizinkan) {
      return res.status(403).json({ message: `Akses ditolak: Anda bukan ${roleYangDiizinkan}` });
    }

    next();
  };
};
