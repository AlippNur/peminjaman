import { useEffect, useState } from "react";

const StatusPeminjaman = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(JSON.parse(localStorage.getItem("peminjaman")) || []);
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>Status Peminjaman</h2>

      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Alat</th>
            <th>Jumlah</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p.id}>
              <td>{p.namaAlat}</td>
              <td>{p.jumlah}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StatusPeminjaman;
