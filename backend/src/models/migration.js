const mysql = require("mysql2");

const konekMysql = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
});

const createUserTable = (koneksi) => {
    const q = `CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY, 
        nama VARCHAR(100), 
        username VARCHAR(100) UNIQUE, 
        password VARCHAR(255),
        role ENUM('admin', 'petugas', 'peminjam') DEFAULT 'peminjam'
    )`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("error buat table users", err.stack);
            return;
        }
        console.log("table user berhasil dibuat");
    });
};

const createAlatTable = (koneksi) => {
    const q = `CREATE TABLE IF NOT EXISTS alat (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        kategori VARCHAR(100),
        stok INT DEFAULT 0
    )`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("error buat table alat", err.stack);
            return;
        }
        console.log("table alat berhasil dibuat");
    });
};

const createPeminjamanTable = (koneksi) => {
    const q = `CREATE TABLE IF NOT EXISTS peminjaman (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        alat_id INT,
        jumlah INT DEFAULT 1,
        tanggal_pinjam DATE,
        status ENUM('menunggu', 'disetujui', 'ditolak', 'kembali') DEFAULT 'menunggu',
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (alat_id) REFERENCES alat(id) ON DELETE CASCADE
    )`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("error buat table peminjaman", err.stack);
            return;
        }
        console.log("table peminjaman berhasil dibuat");
    });
};

const migration = () => {
    konekMysql.connect((err) => {
        if (err) {
            console.error("Error koneksi ke database", err.stack);
            return;
        }
        console.log("berhasil konek mysql");
        konekMysql.query("CREATE DATABASE IF NOT EXISTS peminjaman_alat",
            (err, result) => {
                if (err) {
                    console.error("error membuat database", err.stack);
                    return;
                }
                console.log("Database berhasil dibuat atau sudah ada.");
                const koneksi = require("./db");
                createUserTable(koneksi);
                createAlatTable(koneksi);
                createPeminjamanTable(koneksi);
                konekMysql.end();
            }
        );
    });
};

module.exports = migration;