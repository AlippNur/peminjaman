const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer <token>"

  if (!token) {
    return res.status(401).json({ message: 'Belum login (Token tidak ada)' });
  }

  jwt.verify(token, "RAHASIA_JWT", (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token tidak valid' });
    }

    // Simpan data user hasil decode ke request agar bisa dipakai di middleware berikutnya
    req.user = user;
    next();
  });
};
