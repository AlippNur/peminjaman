import { useEffect, useState } from "react";

const MenyetujuiPeminjaman = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    ambilData();
  }, []);

  const ambilData = () => {
    setData(JSON.parse(localStorage.getItem("peminjaman")) || []);
  };

  const updateStatus = (id, status) => {
    const updated = data.map((p) =>
      p.id === id ? { ...p, status } : p
    );

    localStorage.setItem("peminjaman", JSON.stringify(updated));
    ambilData();
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Persetujuan Peminjaman</h2>

      <table width="100%" border="1" cellPadding="10">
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
          {data.map((p) => (
            <tr key={p.id}>
              <td>{p.namaPeminjam}</td>
              <td>{p.namaAlat}</td>
              <td>{p.jumlah}</td>
              <td>{p.status}</td>
              <td>
                {p.status === "menunggu" && (
                  <>
                    <button
                      onClick={() =>
                        updateStatus(p.id, "disetujui")
                      }
                    >
                      Setujui
                    </button>
                    <button
                      onClick={() =>
                        updateStatus(p.id, "ditolak")
                      }
                    >
                      Tolak
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MenyetujuiPeminjaman;

