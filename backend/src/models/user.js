const koneksi = require("./db");
const bcrypt = require("bcryptjs");

const selectUsers = (callback) => {
  koneksi.query("SELECT id, nama, username, role FROM users", callback);
};

const selectUserById = (id, callback) => {
  koneksi.query(
    "SELECT id, nama, username, role FROM users WHERE id = ?",
    [id],
    callback
  );
};

const selectUserByUsername = (username, callback) => {
  koneksi.query("SELECT * FROM users WHERE username = ?", [username], callback);
};

const insertUser = (nama, username, password, role, callback) => {
  const hashedPassword = bcrypt.hashSync(password, 10);
  koneksi.query(
    "INSERT INTO users (nama, username, password, role) VALUES (?, ?, ?, ?)",
    [nama, username, hashedPassword, role],
    callback
  );
};

const updateUser = (id, nama, username, password, role, callback) => {
  const hashedPassword = bcrypt.hashSync(password, 10);
  koneksi.query(
    "UPDATE users SET nama=?, username=?, password=?, role=? WHERE id=?",
    [nama, username, hashedPassword, role, id],
    callback
  );
};

const deleteUser = (id, callback) => {
  koneksi.query("DELETE FROM users WHERE id = ?", [id], callback);
};

const updatePassword = (id, password, callback) => {
  const hashedPassword = bcrypt.hashSync(password, 10);
  koneksi.query(
    "UPDATE users SET password = ? WHERE id = ?",
    [hashedPassword, id],
    callback
  );
};

const findByUsername = (username, callback) => {
  koneksi.query("SELECT * FROM users WHERE username = ?", [username], callback);
};

module.exports = {
  selectUsers,
  selectUserById,
  selectUserByUsername,
  insertUser,
  updateUser,
  deleteUser,
  updatePassword,
  findByUsername
};
