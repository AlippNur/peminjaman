import { useEffect, useState } from "react";

export default function KelolaUser() {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("peminjam");
  const [users, setUsers] = useState([]);

  // ambil data user saat pertama kali
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("users")) || [
      { id: 1, username: "admin", role: "admin" },
      { id: 2, username: "petugas1", role: "petugas" },
      { id: 3, username: "siswa1", role: "peminjam" },
    ];
    setUsers(data);
    localStorage.setItem("users", JSON.stringify(data));
  }, []);

  // tambah user
  const tambahUser = () => {
    if (!username) {
      alert("Username tidak boleh kosong");
      return;
    }

    const cek = users.find((u) => u.username === username);
    if (cek) {
      alert("Username sudah ada");
      return;
    }

    const userBaru = {
      id: Date.now(),
      username,
      role,
    };

    const update = [...users, userBaru];
    setUsers(update);
    localStorage.setItem("users", JSON.stringify(update));

    setUsername("");
    setRole("peminjam");
  };

  // hapus user
  const hapusUser = (id, roleUser) => {
    if (roleUser === "admin") {
      alert("Admin tidak boleh dihapus");
      return;
    }

    const update = users.filter((u) => u.id !== id);
    setUsers(update);
    localStorage.setItem("users", JSON.stringify(update));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Kelola User</h2>
      <p>Tambah, ubah, dan hapus user</p>

      {/* FORM */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="admin">Admin</option>
          <option value="petugas">Petugas</option>
          <option value="peminjam">Peminjam</option>
        </select>

        <button onClick={tambahUser}>Tambah User</button>
      </div>

      {/* TABEL */}
      <table border="1" width="100%">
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
                  style={{ background: "red", color: "white" }}
                  onClick={() => hapusUser(u.id, u.role)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
