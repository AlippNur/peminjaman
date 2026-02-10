import { useState, useEffect } from "react";
import api from "../services/api";

export default function AjukanPeminjaman() {
  const [alatList, setAlatList] = useState([]);
  const [selectedAlat, setSelectedAlat] = useState("");
  const [jumlah, setJumlah] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchAlat();
  }, []);

  const fetchAlat = async () => {
    try {
      const res = await api.get("/api/peminjam/alat");
      setAlatList(res.data);
    } catch (err) {
      console.error("Gagal mengambil daftar alat:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.id) {
        alert("Sesi habis, silakan login kembali.");
        return;
      }

      await api.post("/api/peminjam/pinjam", {
        user_id: user.id,
        alat_id: selectedAlat,
        jumlah: Number(jumlah),
      });

      alert("Pengajuan peminjaman berhasil terkirim!");
      setSelectedAlat("");
      setJumlah(1);
    } catch (err) {
      console.error("Gagal mengajukan peminjaman:", err.response?.data);
      alert("Gagal mengajukan peminjaman. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Ajukan Peminjaman</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <div style={{ marginBottom: "15px" }}>
          <label>Pilih Alat</label>
          <br />
          <select
            value={selectedAlat}
            onChange={(e) => setSelectedAlat(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", borderRadius: "4px" }}
          >
            <option value="">-- Pilih Alat --</option>
            {alatList.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nama} (Stok: {a.stok})
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Jumlah</label>
          <br />
          <input
            type="number"
            min="1"
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", borderRadius: "4px" }}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !selectedAlat}
          style={{
            padding: "10px 20px",
            background: "#4e73df",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          {isLoading ? "Mengirim..." : "Ajukan Peminjaman"}
        </button>
      </form>
    </div>
  );
}
