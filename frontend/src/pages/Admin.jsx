import "./admin.css";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2>ADMIN</h2>
        <ul>
          <li onClick={() => navigate("/admin")}>Dashboard</li>
          <li onClick={() => navigate("/admin/user")}>Kelola User</li>
          <li onClick={() => navigate("/admin/alat")}>Kelola Alat</li>
          <li onClick={() => navigate("/admin/kategori")}>Kategori Alat</li>
          <li onClick={() => navigate("/admin/peminjaman")}>Peminjaman</li>
          <li onClick={() => navigate("/admin/pengembalian")}>Pengembalian</li>
          <li onClick={() => navigate("/admin/log-aktivitas")}>Log Aktivitas</li>
          <li onClick={() => navigate("/login")} className="logout">
            Logout
          </li>
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">
        <header className="admin-header">
          <h1>Dashboard Admin</h1>
          <p>Aplikasi Peminjaman Alat</p>
        </header>

        {/* STATISTIK */}
        <section className="stat-grid">
          <div className="stat-card">
            <h3>Total User</h3>
            <span>12</span>
          </div>
          <div className="stat-card">
            <h3>Total Alat</h3>
            <span>45</span>
          </div>
          <div className="stat-card">
            <h3>Dipinjam</h3>
            <span>8</span>
          </div>
          <div className="stat-card">
            <h3>Dikembalikan</h3>
            <span>30</span>
          </div>
        </section>

        {/* MENU FITUR */}
        <section className="menu-grid">
          <div className="menu-card" onClick={() => navigate("/admin/user")}>
            <h3>Kelola User</h3>
            <p>CRUD data user</p>
          </div>

          <div className="menu-card" onClick={() => navigate("/admin/alat")}>
            <h3>Kelola Alat</h3>
            <p>CRUD data alat</p>
          </div>

          <div className="menu-card" onClick={() => navigate("/admin/kategori")}>
            <h3>Kategori Alat</h3>
            <p>CRUD kategori alat</p>
          </div>

          <div className="menu-card" onClick={() => navigate("/admin/peminjaman")}>
            <h3>Data Peminjaman</h3>
            <p>Kelola peminjaman</p>
          </div>

          <div className="menu-card" onClick={() => navigate("/admin/pengembalian")}>
            <h3>Pengembalian</h3>
            <p>Kelola pengembalian</p>
          </div>

          <div className="menu-card" onClick={() => navigate("/admin/log")}>
            <h3>Log Aktivitas</h3>
            <p>Riwayat aktivitas</p>
          </div>
        </section>
      </main>
    </div>
  );
}

