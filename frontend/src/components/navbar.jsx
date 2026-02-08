import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h3>Peminjaman Alat</h3>
      <div>
        <Link to="/peminjam" style={styles.link}>Dashboard</Link>
        <button onClick={logout} style={styles.btn}>Logout</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#2563eb",
    color: "white"
  },
  link: {
    color: "white",
    marginRight: "20px",
    textDecoration: "none"
  },
  btn: {
    background: "#ef4444",
    border: "none",
    padding: "8px 14px",
    color: "white",
    cursor: "pointer",
    borderRadius: "5px"
  }
};
