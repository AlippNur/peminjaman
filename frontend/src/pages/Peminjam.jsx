import { useEffect, useState } from "react";
import api from "../services/api"
import Navbar from "../components/navbar"

export default function DashboardPeminjam() {
  const [alat, setAlat] = useState([]);

  useEffect(() => {
    api.get("/peminjam/dashboard").then(res => setAlat(res.data));
  }, []);

  return (
    <>
      <Navbar title="Dashboard Peminjam" />
      <div className="container mt-4">
        <table className="table">
          <tbody>
            {alat.map((a, i) => (
              <tr key={i}>
                <td>{a.nama_alat}</td>
                <td>{a.stok}</td>
                <td>
                  <a href={`/peminjam/pinjam/${a.id}`} className="btn btn-primary btn-sm">
                    Pinjam
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

