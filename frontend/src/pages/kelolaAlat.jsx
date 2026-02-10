import { useEffect, useState } from "react";
import api from "../services/api"; // Impor service API

const KelolaAlat = () => {
  const [namaAlat, setNamaAlat] = useState("");
  const [kategori, setKategori] = useState("");
  const [stok, setStok] = useState("");
  const [alat, setAlat] = useState([]);

  // 1️⃣ Ambil data dari API saat halaman dibuka
  const fetchAlat = async () => {
    try {
      const res = await api.get("/api/admin/alat");
      setAlat(res.data);
    } catch (err) {
      console.error("Gagal mengambil data alat:", err.response?.data);
    }
  };

  useEffect(() => {
    fetchAlat();
  }, []);

  // 2️⃣ Tambah alat via API
  const tambahAlat = async () => {
    if (!namaAlat || !kategori || !stok) {
      alert("Semua field wajib diisi");
      return;
    }

    try {
      await api.post("/api/admin/alat", {
        nama: namaAlat,
        kategori,
        stok: Number(stok),
      });
      alert("Alat berhasil ditambahkan");
      setNamaAlat("");
      setKategori("");
      setStok("");
      fetchAlat(); // Refresh data
    } catch (err) {
      console.error("Gagal menambah alat:", err.response?.data);
      alert("Gagal menambah alat");
    }
  };

  // 3️⃣ Hapus alat via API
  const hapusAlat = async (id) => {
    if (!window.confirm("Yakin hapus alat ini?")) return;
    try {
      await api.delete(`/api/admin/alat/${id}`);
      alert("Alat berhasil dihapus");
      fetchAlat(); // Refresh data
    } catch (err) {
      console.error("Gagal menghapus alat:", err.response?.data);
      alert("Gagal menghapus alat");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Kelola Alat</h2>
      <p>Tambah dan hapus data alat</p>

      {/* FORM TAMBAH */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nama Alat"
          value={namaAlat}
          onChange={(e) => setNamaAlat(e.target.value)}
          style={input}
        />

        <input
          type="text"
          placeholder="Kategori"
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          style={input}
        />

        <input
          type="number"
          placeholder="Stok"
          value={stok}
          onChange={(e) => setStok(e.target.value)}
          style={input}
        />

        <button onClick={tambahAlat} style={btnTambah}>
          Tambah Alat
        </button>
      </div>

      {/* TABLE */}
      <table width="100%" cellPadding="10">
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th>No</th>
            <th>Nama Alat</th>
            <th>Kategori</th>
            <th>Stok</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {alat.map((a, i) => (
            <tr key={a.id}>
              <td>{i + 1}</td>
              <td>{a.nama}</td>
              <td>{a.kategori}</td>
              <td>{a.stok}</td>
              <td>
                <button
                  onClick={() => hapusAlat(a.id)}
                  style={btnHapus}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* STYLE */
const input = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const btnTambah = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnHapus = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "6px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default KelolaAlat;
