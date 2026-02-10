import { useEffect, useState } from "react";

const Pengembalian = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const peminjaman =
      JSON.parse(localStorage.getItem("peminjaman")) || [];
    setData(peminjaman);
  };

  const kembalikan = (id) => {
    const peminjaman =
      JSON.parse(localStorage.getItem("peminjaman")) || [];

    const updated = peminjaman.map((p) =>
      p.id === id
        ? { ...p, status: "menunggu_pengembalian" }
        : p
    );

    localStorage.setItem("peminjaman", JSON.stringify(updated));
    loadData();
    alert("Pengembalian diajukan, tunggu konfirmasi petugas");
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>↩️ Pengembalian Alat</h2>

      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Alat</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.filter(p => p.status === "disetujui").length === 0 ? (
            <tr>
              <td colSpan="3" align="center">
                Tidak ada alat yang bisa dikembalikan
              </td>
            </tr>
          ) : (
            data
              .filter(p => p.status === "disetujui")
              .map((p) => (
                <tr key={p.id}>
                  <td>{p.namaAlat}</td>
                  <td>{p.status}</td>
                  <td>
                    <button onClick={() => kembalikan(p.id)}>
                      Kembalikan
                    </button>
                  </td>
                </tr>
              ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Pengembalian;
