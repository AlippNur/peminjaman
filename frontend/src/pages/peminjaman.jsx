import { useState } from "react";
import "./peminjaman.css";

export default function Peminjaman() {
  const [nama, setNama] = useState("");
  const [alat, setAlat] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [data, setData] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nama || !alat || !tanggal) {
      alert("Lengkapi data!");
      return;
    }

    const newData = {
      nama,
      alat,
      tanggal,
      status: "Dipinjam",
    };

    setData([...data, newData]);

    // reset form
    setNama("");
    setAlat("");
    setTanggal("");
  };

  return (
    <div className="peminjaman-page">
      <h1>Peminjaman Alat</h1>

      {/* FORM */}
      <form className="peminjaman-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nama Peminjam"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        <input
          type="text"
          placeholder="Nama Alat"
          value={alat}
          onChange={(e) => setAlat(e.target.value)}
        />

        <input
          type="date"
          value={tanggal}
          onChange={(e) => setTanggal(e.target.value)}
        />

        <button type="submit">Tambah</button>
      </form>

      {/* TABEL */}
      <table className="peminjaman-table">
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
          {data.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.nama}</td>
              <td>{item.alat}</td>
              <td>{item.tanggal}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
