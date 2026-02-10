import { useEffect, useState } from "react";

export default function Pengembalian() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const pinjam = JSON.parse(localStorage.getItem("peminjaman")) || [];
    const belumKembali = pinjam.filter(p => p.status === "Disetujui");
    setData(belumKembali);
  }, []);

  const kembalikan = (item) => {
    const pengembalian = JSON.parse(localStorage.getItem("pengembalian")) || [];

    pengembalian.push({
      ...item,
      status: "Dikembalikan",
      tanggalKembali: new Date().toLocaleDateString()
    });

    localStorage.setItem("pengembalian", JSON.stringify(pengembalian));

    const peminjaman = JSON.parse(localStorage.getItem("peminjaman")) || [];
    const update = peminjaman.map(p =>
      p.id === item.id ? { ...p, status: "Dikembalikan" } : p
    );

    localStorage.setItem("peminjaman", JSON.stringify(update));
    alert("Alat berhasil dikembalikan");
    window.location.reload();
  };

  return (
    <div>
      <h2>Pengembalian Alat</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Alat</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.nama}</td>
              <td>{d.alat}</td>
              <td>
                <button onClick={() => kembalikan(d)}>
                  Kembalikan
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
