import { useEffect, useState } from "react";
import api from "../../services/api";

export default function DaftarAlat() {
  const [alat, setAlat] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchAlat();
  }, []);

  const fetchAlat = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/api/peminjam/alat");
      setAlat(res.data);
    } catch (err) {
      console.error("Gagal mengambil data alat:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Daftar Alat</h2>

      {isLoading ? (
        <p>Memuat data...</p>
      ) : alat.length === 0 ? (
        <p>Belum ada alat tersedia</p>
      ) : (
        <table border="1" width="100%" style={{ borderCollapse: "collapse" }} cellPadding="10">
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th>No</th>
              <th>Nama Alat</th>
              <th>Kategori</th>
              <th>Stok Tersedia</th>
            </tr>
          </thead>
          <tbody>
            {alat.map((a, i) => (
              <tr key={a.id}>
                <td>{i + 1}</td>
                <td>{a.nama}</td>
                <td>{a.kategori}</td>
                <td>{a.stok}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
