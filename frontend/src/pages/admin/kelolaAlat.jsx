import { useEffect, useState } from "react";

export default function KelolaAlat() {
  const [nama, setNama] = useState("");
  const [stok, setStok] = useState("");
  const [alat, setAlat] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("alat")) || [];
    setAlat(data);
  }, []);

  const tambahAlat = () => {
    if (!nama || !stok) {
      alert("Data tidak lengkap");
      return;
    }

    const alatBaru = {
      id: Date.now(),
      nama,
      stok: Number(stok),
      status: "tersedia",
    };

    const update = [...alat, alatBaru];
    setAlat(update);
    localStorage.setItem("alat", JSON.stringify(update));

    setNama("");
    setStok("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Kelola Alat</h2>

      <input
        placeholder="Nama Alat"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />
      <input
        type="number"
        placeholder="Stok"
        value={stok}
        onChange={(e) => setStok(e.target.value)}
      />
      <button onClick={tambahAlat}>Tambah</button>

      <table border="1" width="100%" style={{ marginTop: 20 }}>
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
    </div>
  );
}
