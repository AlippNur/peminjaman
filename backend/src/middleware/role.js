app.post("/api/login", (req, res) => {
  console.log("BODY:", req.body);

  const { email, password } = req.body;

  connection.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) {
        console.log("DB ERROR:", err);
        return res.status(500).json({ message: "DB error" });
      }

      if (result.length === 0) {
        console.log("EMAIL TIDAK ADA");
        return res.status(401).json({ message: "Email tidak ditemukan" });
      }

      const user = result[0];
      const cocok = await bcrypt.compare(password, user.password);

      console.log("PASSWORD MATCH:", cocok);

      if (!cocok) {
        return res.status(401).json({ message: "Password salah" });
      }

      req.session.user = {
        id: user.id,
        email: user.email,
        role: user.role,
      };

      console.log("SESSION:", req.session.user);

      res.json({
        message: "LOGIN BERHASIL",
        user: req.session.user,
      });
    }
  );
});

module.exports = (roleYangDiizinkan) => {
  return (req, res, next) => {
    if (!req.session.user) {
      return res.redirect('/login');
    }

    if (req.session.user.role !== roleYangDiizinkan) {
      return res.send('Akses ditolak');
    }

    next();
  };
};
