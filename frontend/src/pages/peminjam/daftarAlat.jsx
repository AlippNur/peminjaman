import { useEffect, useState } from "react";

export default function DaftarAlat() {
  const [alat, setAlat] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("alat")) || [];
    setAlat(data);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Daftar Alat</h2>

      {alat.length === 0 ? (
        <p>Belum ada alat tersedia</p>
      ) : (
        <table border="1" width="100%">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Alat</th>
              <th>Stok</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {alat.map((a, i) => (
              <tr key={a.id}>
                <td>{i + 1}</td>
                <td>{a.nama}</td>
                <td>{a.stok}</td>
                <td>{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
