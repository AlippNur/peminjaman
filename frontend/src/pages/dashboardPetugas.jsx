import { useNavigate } from "react-router-dom";
import "./DashboardPetugas.css";

const DashboardPetugas = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>👮 Dashboard Petugas</h1>
        <p>Selamat datang, <strong>Petugas</strong></p>
      </header>

      <div className="dashboard-grid">
        <div
          className="card"
          onClick={() => navigate("/petugas/peminjaman")}
        >
          <h2>✔ Menyetujui Peminjaman</h2>
          <p>Kelola pengajuan peminjaman alat</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/petugas/pengembalian")}
        >
          <h2>🔄 Memantau Pengembalian</h2>
          <p>Lihat status pengembalian alat</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/petugas/laporan")}
        >
          <h2>🧾 Cetak Laporan</h2>
          <p>Generate laporan peminjaman</p>
        </div>

        <div
          className="card logout"
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          <h2>🚪 Logout</h2>
          <p>Keluar dari sistem</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPetugas;
