import { useEffect, useState } from "react";
import api from "../services/api";

const StatusPeminjaman = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchRiwayat();
  }, []);

  const fetchRiwayat = async () => {
    setIsLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.id) return;

      const res = await api.get(`/api/peminjam/riwayat/${user.id}`);
      setData(res.data);
    } catch (err) {
      console.error("Gagal mengambil riwayat:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Status Peminjaman</h2>

      <table border="1" width="100%" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th>Alat</th>
            <th>Jumlah</th>
            <th>Tanggal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr><td colSpan="4" style={{ textAlign: "center" }}>Memuat data...</td></tr>
          ) : data.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: "center" }}>Belum ada pengajuan</td></tr>
          ) : (
            data.map((p) => (
              <tr key={p.id}>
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
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StatusPeminjaman;
