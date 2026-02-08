const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

/* ===== LOGIN ===== */
const login = (req, res) => {
  const { username, password } = req.body;

  User.findByUsername(username, async (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) {
      return res.status(401).json({ message: "User tidak ditemukan" });
    }

    const user = result[0];

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Password salah" });
    }

    // 🔥 BUAT TOKEN DI SINI
    const token = jwt.sign(
      { id: user.id, role: user.role },
      "RAHASIA_JWT",
      { expiresIn: "1d" }
    );

    // 🔥 RESPONSE WAJIB ADA TOKEN
    res.json({
      message: "Login berhasil",
      token,              // ⬅️ INI YANG KURANG
      role: user.role,
      user: {
        id: user.id,
        username: user.username
      }
    });
  });
};

const index = (req, res) => {
  User.selectUsers((err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) {
      return res.status(404).json({ message: "User kosong" });
    }
    res.json(result);
  });
};

const storeUser = (req, res) => {
  const { nama, username, password, role } = req.body;

  if (!nama || !username || !password || !role) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  User.insertUser(nama, username, password, role, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({
      message: "User berhasil ditambahkan",
      id: result.insertId
    });
  });
};

const showUser = (req, res) => {
  const { id } = req.params;

  User.selectUserById(id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }
    res.json(result[0]);
  });
};

const updateUser = (req, res) => {
  const { id } = req.params;
  const { nama, username, password, role } = req.body;

  User.updateUser(id, nama, username, password, role, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User berhasil diupdate" });
  });
};

const destroyUser = (req, res) => {
  const { id } = req.params;

  User.deleteUser(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User berhasil dihapus" });
  });
};

module.exports = {
  index,
  storeUser,
  showUser,
  updateUser,
  destroyUser,
  login
};
