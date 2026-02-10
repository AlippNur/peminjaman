import { useEffect, useState } from "react";

const KelolaUser = () => {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("peminjam");
  const [users, setUsers] = useState([]);

  // 1️⃣ Ambil data dari localStorage saat halaman dibuka
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users"));
    if (savedUsers && savedUsers.length > 0) {
      setUsers(savedUsers);
    } else {
      // default user (pertama kali)
      const defaultUsers = [
        { id: 1, username: "admin", role: "admin" },
        { id: 2, username: "petugas1", role: "petugas" },
        { id: 3, username: "siswa1", role: "peminjam" },
      ];
      setUsers(defaultUsers);
      localStorage.setItem("users", JSON.stringify(defaultUsers));
    }
  }, []);

  // 2️⃣ Simpan ke localStorage setiap users berubah
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, [users]);

  // 3️⃣ Tambah user
  const tambahUser = () => {
    if (!username) {
      alert("Username tidak boleh kosong");
      return;
    }

    const userBaru = {
      id: Date.now(),
      username,
      role,
    };

    setUsers([...users, userBaru]);
    setUsername("");
    setRole("peminjam");
  };

  // 4️⃣ Hapus user
  const hapusUser = (id) => {
    if (!window.confirm("Yakin hapus user ini?")) return;
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Kelola User</h2>
      <p>Tambah, ubah, dan hapus user</p>

      {/* FORM */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={input}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={input}
        >
          <option value="admin">Admin</option>
          <option value="petugas">Petugas</option>
          <option value="peminjam">Peminjam</option>
        </select>

        <button onClick={tambahUser} style={btnTambah}>
          Tambah User
        </button>
      </div>

      {/* TABLE */}
      <table width="100%" cellPadding="10">
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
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
                  onClick={() => hapusUser(u.id)}
                  style={btnHapus}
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
};

/* STYLE */
const input = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const btnTambah = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnHapus = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "6px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default KelolaUser;
