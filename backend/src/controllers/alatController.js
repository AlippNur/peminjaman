const Alat = require("../models/alat");

const index = (req, res) => {
    Alat.selectAlat((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

const store = (req, res) => {
    const { nama, kategori, stok } = req.body;
    Alat.insertAlat(nama, kategori, stok, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Alat berhasil ditambahkan", id: result.insertId });
    });
};

const update = (req, res) => {
    const { id } = req.params;
    const { nama, kategori, stok } = req.body;
    Alat.updateAlat(id, nama, kategori, stok, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Alat berhasil diupdate" });
    });
};

const destroy = (req, res) => {
    const { id } = req.params;
    Alat.deleteAlat(id, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Alat berhasil dihapus" });
    });
};

module.exports = { index, store, update, destroy };
