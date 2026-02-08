import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/api/login", { username, password });

      console.log("LOGIN RESPONSE:", res.data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (res.data.role === "petugas") {
        navigate("/petugas/dashboard");
      } else {
        navigate("/peminjam/dashboard");
      }
    } catch (err) {
      console.error(err.response?.data);
      alert("Login gagal");
    }
  };

  return (
    <form onSubmit={login}>
      <input value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}
