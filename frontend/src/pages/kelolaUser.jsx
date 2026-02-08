import "./kelolaUser.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminUser() {
  const navigate = useNavigate();

  // dummy data (nanti bisa diganti dari API)
  const [users, setUsers] = useState([
    { id: 1, username: "admin", role: "admin" },
    { id: 2, username: "petugas1", role: "petugas" },
    { id: 3, username: "siswa1", role: "peminjam" },
  ]);

  const [username, setUsername] = useState("");
  const [role, setRole] = useState("peminjam");

  const handleTambah = () => {
    if (!username) return alert("Username wajib diisi");

    setUsers([
      ...users,
      {
        id: users.length + 1,
        username,
        role,
      },
    ]);

    setUsername("");
    setRole("peminjam");
  };

  const handleHapus = (id) => {
    if (confirm("Yakin hapus user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2>ADMIN</h2>
        <ul>
          <li onClick={() => navigate("/admin")}>Dashboard</li>
          <li className="active">Kelola User</li>
          <li onClick={() => navigate("/admin/alat")}>Kelola Alat</li>
          <li onClick={() => navigate("/admin/kategori")}>Kategori Alat</li>
          <li onClick={() => navigate("/admin/peminjaman")}>Peminjaman</li>
          <li onClick={() => navigate("/admin/pengembalian")}>Pengembalian</li>
          <li onClick={() => navigate("/admin/log")}>Log Aktivitas</li>
          <li className="logout" onClick={() => navigate("/login")}>
            Logout
          </li>
        </ul>
      </aside>

      {/* MAIN */}
      <main className="admin-main">
        <h1>Kelola User</h1>
        <p>Tambah, ubah, dan hapus user</p>

        {/* FORM */}
        <div className="form-user">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="admin">Admin</option>
            <option value="petugas">Petugas</option>
            <option value="peminjam">Peminjam</option>
          </select>

          <button onClick={handleTambah}>Tambah User</button>
        </div>

        {/* TABLE */}
        <table className="user-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Username</th>
              <th>Role</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id}>
                <td>{i + 1}</td>
                <td>{u.username}</td>
                <td>{u.role}</td>
                <td>
                  <button
                    className="btn-delete"
                    onClick={() => handleHapus(u.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}
