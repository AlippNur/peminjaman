import { useEffect, useState } from "react";
import api from "../../services/api";

export default function DataPeminjaman() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchPeminjaman();
  }, []);

  const fetchPeminjaman = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/api/admin/peminjaman");
      setData(res.data);
    } catch (err) {
      console.error("Gagal mengambil data peminjaman:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Data Peminjaman (Admin)</h2>

      {isLoading ? (
        <p>Memuat data...</p>
      ) : data.length === 0 ? (
        <p>❌ Belum ada data peminjaman</p>
      ) : (
        <table border="1" width="100%" style={{ borderCollapse: "collapse" }} cellPadding="10">
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th>No</th>
              <th>Nama Peminjam</th>
              <th>Alat</th>
              <th>Jumlah</th>
              <th>Status</th>
              <th>Tanggal Pinjam</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={d.id}>
                <td>{i + 1}</td>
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
                <td>{new Date(d.tanggal_pinjam).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
