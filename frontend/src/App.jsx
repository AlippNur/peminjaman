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
import Pengembalian from "./pages/pengembalian";
import LogAktivitas from "./pages/logAktivitas";
import DashboardPetugas from "./pages/dashboardPetugas";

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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
