import { Link } from "react-router-dom";

export default function DashboardAdmin() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard Admin</h1>
      <p>Selamat datang di halaman admin</p>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Link to="/admin/peminjaman">
          <button>Data Peminjaman</button>
        </Link>

        <Link to="/admin/pengembalian">
          <button>Data Pengembalian</button>
        </Link>
      </div>
    </div>
  );
}
