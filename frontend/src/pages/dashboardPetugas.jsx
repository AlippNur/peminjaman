import { Link } from "react-router-dom";

const DashboardPetugas = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard Petugas</h1>
      <p>Selamat datang, Petugas 👋</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "15px", marginTop: "20px" }}>
        
        <Link to="/petugas/peminjaman" style={cardStyle}>
          <h3>Menyetujui Peminjaman</h3>
          <p>Kelola pengajuan peminjaman alat</p>
        </Link>

        <Link to="/petugas/pengembalian" style={cardStyle}>
          <h3>Memantau Pengembalian</h3>
          <p>Lihat status pengembalian alat</p>
        </Link>

        <Link to="/petugas/laporan" style={cardStyle}>
          <h3>Cetak Laporan</h3>
          <p>Generate laporan peminjaman</p>
        </Link>

        <Link to="/logout" style={{ ...cardStyle, backgroundColor: "#ffdddd" }}>
          <h3>Logout</h3>
        </Link>

      </div>
    </div>
  );
};

const cardStyle = {
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  textDecoration: "none",
  color: "#000",
  backgroundColor: "#f9f9f9",
};

export default DashboardPetugas;
