import { useEffect, useState } from "react";

export default function MemantauPengembalian() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const pengembalian = JSON.parse(localStorage.getItem("pengembalian")) || [];
    setData(pengembalian);
  }, []);

  return (
    <div>
      <h2>Memantau Pengembalian</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Alat</th>
            <th>Tanggal Kembali</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.nama}</td>
              <td>{d.alat}</td>
              <td>{d.tanggalKembali}</td>
              <td>{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
