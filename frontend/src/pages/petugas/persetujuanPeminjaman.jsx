import { useEffect, useState } from "react";

export default function PersetujuanPeminjaman() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(JSON.parse(localStorage.getItem("peminjaman")) || []);
  }, []);

  const setujui = (id) => {
    const update = data.map(d =>
      d.id === id ? { ...d, status: "disetujui" } : d
    );

    setData(update);
    localStorage.setItem("peminjaman", JSON.stringify(update));
  };

  return (
    <div>
      <h2>Persetujuan Peminjaman</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Alat</th>
            <th>Jumlah</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.namaPeminjam}</td>
              <td>{d.alat}</td>
              <td>{d.jumlah}</td>
              <td>{d.status}</td>
              <td>
                {d.status === "menunggu" && (
                  <button onClick={() => setujui(d.id)}>Setujui</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
