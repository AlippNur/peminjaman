import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/navbar"

export default function PeminjamDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/peminjaman")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>Dashboard Peminjam</h2>

        {/* CARD */}
        <div style={styles.cards}>
          <div style={styles.card}>
            <h3>{data.length}</h3>
            <p>Total Peminjaman</p>
          </div>
        </div>

        {/* TABLE */}
        <div style={styles.tableBox}>
          <h3>Data Peminjaman</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Alat</th>
                <th>Tanggal Pinjam</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{item.nama_alat}</td>
                  <td>{item.tanggal_pinjam}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "30px"
  },
  cards: {
    display: "flex",
    marginBottom: "30px"
  },
  card: {
    background: "#f1f5f9",
    padding: "20px",
    width: "200px",
    borderRadius: "8px",
    textAlign: "center"
  },
  tableBox: {
    background: "white",
    padding: "20px",
    borderRadius: "8px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  }
};
