import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Admin from "./pages/Admin";
import Petugas from "./pages/Petugas";
import Peminjam from "./pages/Peminjam";
import PeminjamDashboard from "./pages/peminjamanDashboard";
import ProtectedRoute from "./components/protectedRoute";
import KelolaAlat from "./pages/kelolaAlat";
import KelolaUser from "./pages/kelolaUser";
import Peminjaman from "./pages/peminjaman";
import Pengembalian from "./pages/peminjam/pengembalian";
import LogAktivitas from "./pages/logAktivitas";
import DashboardPetugas from "./pages/dashboardPetugas";
import DashboardPeminjam from "./pages/dashboardPeminjam";
import MenyetujuiPeminjaman from "./pages/petugas/menyutujuiPeminjaman";
import MemantauPengembalian from "./pages/petugas/memantauPengembalian";
import CetakLaporan from "./pages/CetakLaporan";
import AjukanPeminjaman from "./pages/ajukanPeminjaman";
import DataPeminjaman from "./pages/admin/dataPeminjaman";
import DataPengembalian from "./pages/admin/dataPengembalian";
import DaftarAlat from "./pages/peminjam/daftarAlat";
import PersetujuanPeminjaman from "./pages/petugas/persetujuanPeminjaman";




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <Admin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/petugas"
          element={
            <ProtectedRoute role="petugas">
              <Petugas />
            </ProtectedRoute>
          }
        />

        <Route
          path="/peminjam"
          element={
            <ProtectedRoute role="peminjam">
              <Peminjam />
            </ProtectedRoute>
          }
        />

        {/* DASHBOARD SETELAH LOGIN */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="admin">
              <PeminjamDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/admin/alat" element={<KelolaAlat />} />
        <Route path="/admin/user" element={<KelolaUser />} />
        <Route path="/admin/peminjaman" element={<Peminjaman />} />
        <Route path="/admin/pengembalian" element={<Pengembalian />} />
        <Route path="/admin/log" element={<LogAktivitas />} />
        <Route path="/petugas/dashboard" element={<DashboardPetugas />} />
        <Route path="/peminjam/dashboard" element={<DashboardPeminjam />} />
        <Route path="/petugas/pengembalian" element={<MemantauPengembalian />} />
        <Route
          path="/petugas/peminjaman"
          element={<MenyetujuiPeminjaman />}
        />
        <Route path="/petugas/laporan" element={<CetakLaporan />} />
        <Route path="/peminjam/ajukan" element={<AjukanPeminjaman />} />
        <Route path="/admin/peminjaman" element={<DataPeminjaman />} />
<Route path="/admin/pengembalian" element={<DataPengembalian />} />
<Route path="/peminjam/daftar-alat" element={<DaftarAlat />} />
<Route path="/petugas/persetujuan" element={<PersetujuanPeminjaman />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
