import { useEffect, useState } from "react";

export default function MenyetujuiPeminjaman() {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(JSON.parse(localStorage.getItem("peminjaman")) || []);
  }, []);

  const setujui = (id) => {
    const update = data.map((item) =>
      item.id === id
        ? {
            ...item,
            status: "Disetujui Petugas",
            disetujuiPetugas: true,
          }
        : item
    );

    localStorage.setItem("peminjaman", JSON.stringify(update));
    setData(update);
  };

  return (
    <div>
      <h2>Menyetujui Peminjaman</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Alat</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d) => (
            <tr key={d.id}>
              <td>{d.nama}</td>
              <td>{d.alat}</td>
              <td>{d.status}</td>
              <td>
                {!d.disetujuiPetugas && (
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
