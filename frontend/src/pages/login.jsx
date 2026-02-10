import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await api.post("/api/login", { username, password });

      console.log("LOGIN RESPONSE:", res.data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (res.data.role === "petugas") {
        navigate("/petugas/dashboard");
      } else {
        navigate("/peminjam/dashboard");
      }
    } catch (err) {
      console.error(err.response?.data);
      alert("Login gagal. Periksa kembali username dan password Anda.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-icon">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <rect width="60" height="60" rx="12" fill="#4e73df" />
              <path d="M20 25h20v3H20v-3zm0 7h20v3H20v-3z" fill="white" />
              <path d="M18 20h24a2 2 0 012 2v16a2 2 0 01-2 2H18a2 2 0 01-2-2V22a2 2 0 012-2z" stroke="white" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <h2>Sistem Peminjaman Alat</h2>
          <p>Masuk ke akun Anda untuk melanjutkan</p>
        </div>

        <form onSubmit={login} className="login-form">
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <div className="login-footer">
          <p>Belum punya akun? Hubungi administrator</p>
        </div>
      </div>
    </div>
  );
}