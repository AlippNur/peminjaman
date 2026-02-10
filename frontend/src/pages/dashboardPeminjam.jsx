import { Link } from "react-router-dom";
import "./DashboardPeminjam.css";

const DashboardPeminjam = () => {
  const userName = localStorage.getItem("username") || "Peminjam";

  const menus = [
    { title: "Daftar Alat", icon: "📦", link: "/peminjam/daftar-alat" },
    { title: "Ajukan Peminjaman", icon: "📝", link: "/peminjam/ajukan" },
    { title: "Status Peminjaman", icon: "📊", link: "/peminjam/status" },
    { title: "Pengembalian", icon: "↩️", link: "/peminjam/pengembalian" },
  ];

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h2>Dashboard</h2>
          <p>Halo, <strong>{userName}</strong></p>
        </div>
        <button
          className="logout"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </header>

      <section className="stats">
        <div className="stat">📦 <span>12</span> Alat</div>
        <div className="stat">✅ <span>3</span> Dipinjam</div>
        <div className="stat">⏳ <span>1</span> Menunggu</div>
        <div className="stat">📅 <span>5</span> Total</div>
      </section>

      <section className="menu">
        {menus.map((m, i) => (
          <Link to={m.link} key={i} className="menu-card">
            <span>{m.icon}</span>
            <p>{m.title}</p>
          </Link>
        ))}
      </section>
    </div>
  );
};

export default DashboardPeminjam;
