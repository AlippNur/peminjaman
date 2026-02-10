import { useEffect, useState } from "react";

export default function Laporan() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const pinjam = JSON.parse(localStorage.getItem("peminjaman")) || [];
    const kembali = JSON.parse(localStorage.getItem("pengembalian")) || [];

    const gabung = [...pinjam, ...kembali];
    setData(gabung);
  }, []);

  const cetak = () => {
    window.print();
  };

  return (
    <div>
      <h2>Laporan Peminjaman</h2>
      <table border="1" width="100%">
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
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{d.nama}</td>
              <td>{d.alat}</td>
              <td>{d.tanggalKembali || d.tanggal}</td>
              <td>{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={cetak}>Cetak</button>
    </div>
  );
}
