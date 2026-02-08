app.post("/api/login", (req, res) => {
  const { username, password, role } = req.body;

  // CONTOH SEDERHANA (SESUAIKAN DB)
  if (username === "admin" && password === "123" && role === "admin") {
    return res.json({
      token: "admin-token",
      role: "admin",
    });
  }

  if (username === "petugas" && password === "123" && role === "petugas") {
    return res.json({
      token: "petugas-token",
      role: "petugas",
    });
  }

  if (username === "peminjam" && password === "123" && role === "peminjam") {
    return res.json({
      token: "peminjam-token",
      role: "peminjam",
    });
  }

  return res.status(401).json({ message: "Login gagal" });
});
