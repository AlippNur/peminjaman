import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./kelolaAlat.css";

const KelolaAlat = () => {
  const navigate = useNavigate();

  const [alat, setAlat] = useState([
    { id: 1, nama: "Laptop", stok: 5 },
    { id: 2, nama: "Proyektor", stok: 2 },
  ]);

  const [nama, setNama] = useState("");
  const [stok, setStok] = useState("");

  const tambahAlat = () => {
    if (!nama || !stok) {
      alert("Nama dan stok wajib diisi");
      return;
    }

    setAlat([
      ...alat,
      { id: Date.now(), nama, stok: Number(stok) },
    ]);

    setNama("");
    setStok("");
  };

  const hapusAlat = (id) => {
    if (confirm("Hapus alat ini?")) {
      setAlat(alat.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="alat-container">
      <header className="alat-header">
        <h2>Kelola Alat</h2>
        <button onClick={() => navigate("/admin")} className="btn-back">
          ← Kembali
        </button>
      </header>

      {/* FORM */}
      <div className="alat-form">
        <input
          type="text"
          placeholder="Nama alat"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        <input
          type="number"
          placeholder="Stok"
          value={stok}
          onChange={(e) => setStok(e.target.value)}
        />
        <button onClick={tambahAlat}>Tambah</button>
      </div>

      {/* TABLE */}
      <table className="alat-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Alat</th>
            <th>Stok</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {alat.map((a, i) => (
            <tr key={a.id}>
              <td>{i + 1}</td>
              <td>{a.nama}</td>
              <td>{a.stok}</td>
              <td>
                <button
                  className="btn-hapus"
                  onClick={() => hapusAlat(a.id)}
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

export default KelolaAlat;
