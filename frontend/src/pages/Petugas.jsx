import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/navbar";

export default function DashboardPetugas() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/petugas/dashboard").then(res => setData(res.data));
  }, []);

  return (
    <>
      <Navbar title="Dashboard Petugas" />
      <div className="container mt-4">
        <h4>Peminjaman Menunggu</h4>
        <table className="table">
          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <td>{d.user_id}</td>
                <td>
                  <a href={`/petugas/setujui/${d.id}`} className="btn btn-success btn-sm">
                    Setujui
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

