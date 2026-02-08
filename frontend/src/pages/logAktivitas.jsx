import "./logAktivitas.css";

export default function LogAktivitas() {
  const logs = [
    {
      id: 1,
      user: "Admin",
      aktivitas: "Menambahkan peminjaman Laptop",
      waktu: "2026-02-02 09:30",
    },
    {
      id: 2,
      user: "Petugas",
      aktivitas: "Mengembalikan Proyektor",
      waktu: "2026-02-02 10:15",
    },
    {
      id: 3,
      user: "Admin",
      aktivitas: "Menambahkan user baru",
      waktu: "2026-02-02 11:00",
    },
  ];

  return (
    <div className="log-page">
      <h1>Log Aktivitas</h1>

      <table className="log-table">
        <thead>
          <tr>
            <th>No</th>
            <th>User</th>
            <th>Aktivitas</th>
            <th>Waktu</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, index) => (
            <tr key={log.id}>
              <td>{index + 1}</td>
              <td>{log.user}</td>
              <td>{log.aktivitas}</td>
              <td>{log.waktu}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
