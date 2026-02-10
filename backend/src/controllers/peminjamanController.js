const Peminjaman = require("../models/peminjaman");

const index = (req, res) => {
    Peminjaman.selectPeminjaman((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

const history = (req, res) => {
    const { id } = req.params;
    Peminjaman.selectPeminjamanByUser(id, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

const apply = (req, res) => {
    const { user_id, alat_id, jumlah } = req.body;
    Peminjaman.insertPeminjaman(user_id, alat_id, jumlah, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Pengajuan peminjaman berhasil", id: result.insertId });
    });
};

const approve = (req, res) => {
    const { id } = req.params;
    Peminjaman.updateStatusPeminjaman(id, "disetujui", (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Peminjaman disetujui" });
    });
};

const reject = (req, res) => {
    const { id } = req.params;
    Peminjaman.updateStatusPeminjaman(id, "ditolak", (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Peminjaman ditolak" });
    });
};

const store = (req, res) => {
    const { user_id, alat_id, jumlah, status } = req.body;
    Peminjaman.insertPeminjaman(user_id, alat_id, jumlah, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        if (status && status !== 'menunggu') {
            Peminjaman.updateStatusPeminjaman(result.insertId, status, (err2) => {
                if (err2) return res.status(500).json({ error: err2.message });
                res.status(201).json({ message: "Peminjaman berhasil ditambahkan", id: result.insertId });
            });
        } else {
            res.status(201).json({ message: "Peminjaman berhasil ditambahkan", id: result.insertId });
        }
    });
};

const update = (req, res) => {
    const { id } = req.params;
    const { user_id, alat_id, jumlah, status } = req.body;
    Peminjaman.updatePeminjaman(id, user_id, alat_id, jumlah, status, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Peminjaman berhasil diupdate" });
    });
};

const destroy = (req, res) => {
    const { id } = req.params;
    Peminjaman.deletePeminjaman(id, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Peminjaman berhasil dihapus" });
    });
};

module.exports = { index, history, apply, approve, reject, store, update, destroy };
