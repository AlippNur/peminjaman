const koneksi = require("./db");

const selectPeminjaman = (callback) => {
    const q = `
    SELECT p.*, u.nama as nama_peminjam, a.nama as nama_alat 
    FROM peminjaman p 
    JOIN users u ON p.user_id = u.id 
    JOIN alat a ON p.alat_id = a.id
  `;
    koneksi.query(q, callback);
};

const selectPeminjamanByUser = (user_id, callback) => {
    const q = `
    SELECT p.*, a.nama as nama_alat 
    FROM peminjaman p 
    JOIN alat a ON p.alat_id = a.id
    WHERE p.user_id = ?
  `;
    koneksi.query(q, [user_id], callback);
};

const insertPeminjaman = (user_id, alat_id, jumlah, callback) => {
    const q = "INSERT INTO peminjaman (user_id, alat_id, jumlah, tanggal_pinjam, status) VALUES (?, ?, ?, CURDATE(), 'menunggu')";
    koneksi.query(q, [user_id, alat_id, jumlah], callback);
};

const updateStatusPeminjaman = (id, status, callback) => {
    koneksi.query(
        "UPDATE peminjaman SET status = ? WHERE id = ?",
        [status, id],
        callback
    );
};

const updatePeminjaman = (id, user_id, alat_id, jumlah, status, callback) => {
    const q = "UPDATE peminjaman SET user_id=?, alat_id=?, jumlah=?, status=? WHERE id=?";
    koneksi.query(q, [user_id, alat_id, jumlah, status, id], callback);
};

const deletePeminjaman = (id, callback) => {
    koneksi.query("DELETE FROM peminjaman WHERE id = ?", [id], callback);
};

module.exports = {
    selectPeminjaman,
    selectPeminjamanByUser,
    insertPeminjaman,
    updateStatusPeminjaman,
    updatePeminjaman,
    deletePeminjaman,
};
