import { useEffect, useState } from "react";

const DaftarAlat = () => {
  const [alat, setAlat] = useState([]);

  useEffect(() => {
    setAlat(JSON.parse(localStorage.getItem("alat")) || []);
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>Daftar Alat</h2>

      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Nama Alat</th>
            <th>Stok</th>
          </tr>
        </thead>
        <tbody>
          {alat.map((a, i) => (
            <tr key={i}>
              <td>{a.nama}</td>
              <td>{a.stok}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DaftarAlat;
