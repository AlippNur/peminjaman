import { useState } from "react";
import "./pengembalian.css";

export default function Pengembalian() {
  const [data, setData] = useState([
    {
      id: 1,
      nama: "Andi",
      alat: "Laptop",
      tanggal: "2026-02-01",
      status: "Dipinjam",
    },
    {
      id: 2,
      nama: "Budi",
      alat: "Proyektor",
      tanggal: "2026-02-02",
      status: "Dipinjam",
    },
  ]);

  const handleKembalikan = (id) => {
    const updateData = data.map((item) =>
      item.id === id ? { ...item, status: "Dikembalikan" } : item
    );
    setData(updateData);
  };

  return (
    <div className="pengembalian-page">
      <h1>Pengembalian Alat</h1>

      <table className="pengembalian-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Peminjam</th>
            <th>Nama Alat</th>
            <th>Tanggal Pinjam</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.nama}</td>
              <td>{item.alat}</td>
              <td>{item.tanggal}</td>
              <td>
                <span
                  className={
                    item.status === "Dipinjam" ? "status-pinjam" : "status-kembali"
                  }
                >
                  {item.status}
                </span>
              </td>
              <td>
                {item.status === "Dipinjam" && (
                  <button
                    className="btn-kembali"
                    onClick={() => handleKembalikan(item.id)}
                  >
                    Kembalikan
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
