import { useEffect, useState } from "react";

export default function DataPengembalianAdmin() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const pengembalian = JSON.parse(localStorage.getItem("pengembalian")) || [];
    setData(pengembalian);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Data Pengembalian</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Alat</th>
            <th>Tanggal</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="4" align="center">Belum ada pengembalian</td>
            </tr>
          ) : (
            data.map((d, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{d.nama}</td>
                <td>{d.alat}</td>
                <td>{d.tanggal}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
