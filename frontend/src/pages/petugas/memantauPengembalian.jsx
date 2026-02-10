import { useEffect, useState } from "react";

const MemantauPengembalian = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const peminjaman =
      JSON.parse(localStorage.getItem("peminjaman")) || [];

    setData(
      peminjaman.filter(
        (p) =>
          p.status === "menunggu_pengembalian" ||
          p.status === "dikembalikan"
      )
    );
  };

  const konfirmasiPengembalian = (id) => {
    const peminjaman =
      JSON.parse(localStorage.getItem("peminjaman")) || [];

    const updated = peminjaman.map((p) =>
      p.id === id
        ? { ...p, status: "dikembalikan" }
        : p
    );

    localStorage.setItem("peminjaman", JSON.stringify(updated));
    loadData();
    alert("Pengembalian dikonfirmasi");
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>📋 Memantau Pengembalian</h2>

      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Nama Peminjam</th>
            <th>Nama Alat</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="4" align="center">
                Belum ada pengembalian
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id}>
                <td>{item.namaPeminjam}</td>
                <td>{item.namaAlat}</td>
                <td>{item.status}</td>
                <td>
                  {item.status === "menunggu_pengembalian" && (
                    <button onClick={() => konfirmasiPengembalian(item.id)}>
                      Konfirmasi
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MemantauPengembalian;
