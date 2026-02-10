import { useState } from "react";

export default function AjukanPeminjaman() {
  const [nama, setNama] = useState("");
  const [alat, setAlat] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = JSON.parse(localStorage.getItem("peminjaman")) || [];

    const peminjamanBaru = {
      id: Date.now(),
      nama,
      alat,
      tanggal: new Date().toLocaleDateString(),
      status: "Menunggu",
      disetujuiPetugas: false,
      disetujuiAdmin: false,
    };

    data.push(peminjamanBaru);
    localStorage.setItem("peminjaman", JSON.stringify(data));

    alert("Pengajuan berhasil dikirim");

    setNama("");
    setAlat("");
  };

  return (
    <div>
      <h2>Ajukan Peminjaman</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nama</label>
          <br />
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Nama Alat</label>
          <br />
          <input
            type="text"
            value={alat}
            onChange={(e) => setAlat(e.target.value)}
            required
          />
        </div>

        <button type="submit">Ajukan</button>
      </form>
    </div>
  );
}
