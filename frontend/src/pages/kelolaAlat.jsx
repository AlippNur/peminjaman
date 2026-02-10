import { useEffect, useState } from "react";

const KelolaAlat = () => {
  const [namaAlat, setNamaAlat] = useState("");
  const [kategori, setKategori] = useState("");
  const [stok, setStok] = useState("");
  const [alat, setAlat] = useState([]);

  // 1️⃣ Ambil data dari localStorage saat halaman dibuka
  useEffect(() => {
    const savedAlat = JSON.parse(localStorage.getItem("alat"));
    if (savedAlat && savedAlat.length > 0) {
      setAlat(savedAlat);
    } else {
      // data awal (default)
      const defaultAlat = [
        { id: 1, nama: "Laptop", kategori: "Elektronik", stok: 5 },
        { id: 2, nama: "Proyektor", kategori: "Elektronik", stok: 2 },
      ];
      setAlat(defaultAlat);
      localStorage.setItem("alat", JSON.stringify(defaultAlat));
    }
  }, []);

  // 2️⃣ Simpan ke localStorage setiap data alat berubah
  useEffect(() => {
    if (alat.length > 0) {
      localStorage.setItem("alat", JSON.stringify(alat));
    }
  }, [alat]);

  // 3️⃣ Tambah alat
  const tambahAlat = () => {
    if (!namaAlat || !kategori || !stok) {
      alert("Semua field wajib diisi");
      return;
    }

    const alatBaru = {
      id: Date.now(),
      nama: namaAlat,
      kategori,
      stok: Number(stok),
    };

    setAlat([...alat, alatBaru]);
    setNamaAlat("");
    setKategori("");
    setStok("");
  };

  // 4️⃣ Hapus alat
  const hapusAlat = (id) => {
    if (!window.confirm("Yakin hapus alat ini?")) return;
    setAlat(alat.filter((a) => a.id !== id));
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
