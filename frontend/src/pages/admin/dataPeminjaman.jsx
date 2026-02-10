import { useEffect, useState } from "react";

export default function DataPeminjaman() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const peminjaman = JSON.parse(
      localStorage.getItem("peminjaman")
    ) || [];

    console.log("DATA PEMINJAMAN ADMIN:", peminjaman);
    setData(peminjaman);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Data Peminjaman (Admin)</h2>

      {data.length === 0 ? (
        <p>❌ Belum ada data peminjaman</p>
      ) : (
        <table border="1" width="100%">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Peminjam</th>
              <th>Alat</th>
              <th>Jumlah</th>
              <th>Status</th>
              <th>Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={d.id}>
                <td>{i + 1}</td>
                <td>{d.namaPeminjam}</td>
                <td>{d.alat}</td>
                <td>{d.jumlah}</td>
                <td>{d.status}</td>
                <td>{d.tanggal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
