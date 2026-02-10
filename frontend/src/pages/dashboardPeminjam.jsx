import { Link } from "react-router-dom";

const DashboardPeminjam = () => {
  return (
    <div style={{ padding: 30 }}>
      <h2>Dashboard Peminjam</h2>
      <p>Selamat datang, Peminjam</p>

      <div style={{ display: "flex", gap: 20 }}>
        <Link to="/peminjam/daftar-alat">Daftar Alat</Link>
        <Link to="/peminjam/ajukan">📝 Ajukan Peminjaman</Link>
        <Link to="/peminjam/status">📊 Status Peminjaman</Link>
        <Link to="/peminjam/pengembalian">↩️ Pengembalian</Link>
      </div>
    </div>
  );
};

export default DashboardPeminjam;
