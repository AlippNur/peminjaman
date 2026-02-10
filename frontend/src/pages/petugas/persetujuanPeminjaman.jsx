import { useEffect, useState } from "react";
import api from "../../services/api";

export default function PersetujuanPeminjaman() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchPeminjaman();
  }, []);

  const fetchPeminjaman = async () => {
    try {
      const res = await api.get("/api/petugas/peminjaman");
      setData(res.data);
    } catch (err) {
      console.error("Gagal mengambil data peminjaman:", err);
    }
  };

  const setujui = async (id) => {
    setIsLoading(true);
    try {
      await api.put(`/api/petugas/setujui/${id}`);
      alert("Peminjaman berhasil disetujui");
      fetchPeminjaman();
    } catch (err) {
      console.error("Gagal menyetujui:", err);
      alert("Gagal menyetujui peminjaman");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Persetujuan Peminjaman</h2>

      <table border="1" width="100%" style={{ borderCollapse: "collapse" }} cellPadding="10">
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th>Peminjam</th>
            <th>Alat</th>
            <th>Jumlah</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr><td colSpan="5" style={{ textAlign: "center" }}>Tidak ada data</td></tr>
          ) : (
            data.map(d => (
              <tr key={d.id}>
                <td>{d.nama_peminjam}</td>
                <td>{d.nama_alat}</td>
                <td>{d.jumlah}</td>
                <td>
                  <span style={{
                    padding: "4px 8px",
                    borderRadius: "4px",
                    background: d.status === "menunggu" ? "#fef3c7" : d.status === "disetujui" ? "#d1fae5" : "#fee2e2",
                    color: d.status === "menunggu" ? "#92400e" : d.status === "disetujui" ? "#065f46" : "#991b1b"
                  }}>
                    {d.status}
                  </span>
                </td>
                <td>
                  {d.status === "menunggu" && (
                    <button
                      onClick={() => setujui(d.id)}
                      disabled={isLoading}
                      style={{ background: "#10b981", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                    >
                      Setujui
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
