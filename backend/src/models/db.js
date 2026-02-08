const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "peminjaman_alat"
});

db.connect((err) => {
  if (err) {
    console.error("Gagal koneksi DB:", err);
  } else {
    console.log("Database terhubung!");
  }
});

module.exports = db;
