import { useEffect, useState } from "react";

const CetakLaporan = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("laporanPeminjaman")) || [];
    setData(saved);
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>🧾 Laporan Peminjaman</h2>

      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Alat</th>
            <th>Tanggal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={d.id}>
              <td>{i + 1}</td>
              <td>{d.nama}</td>
              <td>{d.alat}</td>
              <td>{d.tanggal}</td>
              <td>{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button onClick={() => window.print()}>🖨️ Cetak</button>
    </div>
  );
};

export default CetakLaporan;
