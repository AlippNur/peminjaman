const koneksi = require("./db");

const selectAlat = (callback) => {
    koneksi.query("SELECT * FROM alat", callback);
};

const selectAlatById = (id, callback) => {
    koneksi.query("SELECT * FROM alat WHERE id = ?", [id], callback);
};

const insertAlat = (nama, kategori, stok, callback) => {
    koneksi.query(
        "INSERT INTO alat (nama, kategori, stok) VALUES (?, ?, ?)",
        [nama, kategori, stok],
        callback
    );
};

const updateAlat = (id, nama, kategori, stok, callback) => {
    koneksi.query(
        "UPDATE alat SET nama=?, kategori=?, stok=? WHERE id=?",
        [nama, kategori, stok, id],
        callback
    );
};

const deleteAlat = (id, callback) => {
    koneksi.query("DELETE FROM alat WHERE id = ?", [id], callback);
};

module.exports = {
    selectAlat,
    selectAlatById,
    insertAlat,
    updateAlat,
    deleteAlat,
};
