import { useEffect, useState } from "react";
import api from "../services/api";

const MenyetujuiPeminjaman = () => {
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

  const handleStatus = async (id, action) => {
    setIsLoading(true);
    try {
      const endpoint = action === "setuju" ? `/api/petugas/setujui/${id}` : `/api/petugas/tolak/${id}`;
      await api.put(endpoint);
      alert(`Peminjaman berhasil ${action === "setuju" ? "disetujui" : "ditolak"}`);
      fetchPeminjaman(); // Refresh data
    } catch (err) {
      console.error(`Gagal ${action} peminjaman:`, err.response?.data);
      alert("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Persetujuan Peminjaman (Petugas)</h2>

      <table width="100%" border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th>Peminjam</th>
            <th>Alat</th>
            <th>Jumlah</th>
            <th>Tanggal</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>Tidak ada data pengajuan</td>
            </tr>
          ) : (
            data.map((p) => (
              <tr key={p.id}>
                <td>{p.nama_peminjam}</td>
                <td>{p.nama_alat}</td>
                <td>{p.jumlah}</td>
                <td>{new Date(p.tanggal_pinjam).toLocaleDateString()}</td>
                <td>
                  <span style={{
                    padding: "4px 8px",
                    borderRadius: "4px",
                    background: p.status === "menunggu" ? "#fef3c7" : p.status === "disetujui" ? "#d1fae5" : "#fee2e2",
                    color: p.status === "menunggu" ? "#92400e" : p.status === "disetujui" ? "#065f46" : "#991b1b"
                  }}>
                    {p.status}
                  </span>
                </td>
                <td>
                  {p.status === "menunggu" && (
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        disabled={isLoading}
                        onClick={() => handleStatus(p.id, "setuju")}
                        style={{ background: "#10b981", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                      >
                        Setujui
                      </button>
                      <button
                        disabled={isLoading}
                        onClick={() => handleStatus(p.id, "tolak")}
                        style={{ background: "#ef4444", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                      >
                        Tolak
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MenyetujuiPeminjaman;

