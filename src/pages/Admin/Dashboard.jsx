import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import Sidebar from "../../Components/Sidebar/Sidebar";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [donorCount, setDonorCount] = useState(0);
  const [requestCount, setRequestCount] = useState(0);
  const [queryCount, setQueryCount] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const donorSnapshot = await getDocs(collection(db, "donors"));
        const requestSnapshot = await getDocs(collection(db, "requests"));
        const querySnapshot = await getDocs(collection(db, "queries"));

        setDonorCount(donorSnapshot.size);
        setRequestCount(requestSnapshot.size);
        setQueryCount(querySnapshot.size);
      } catch (error) {
        console.error("Error fetching dashboard statistics:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Manage blood donors and blood requests efficiently.</p>
        </div>

        <div className="dashboard-body">
          <div className="stats-cards">
            <div className="card" onClick={() => navigate("/donor")}>
              <h2>Total Donors</h2>
              <p>{donorCount}</p>
            </div>

            <div className="card" onClick={() => navigate("/requestor")}>
              <h2>Total Requests</h2>
              <p>{requestCount}</p>
            </div>

            <div className="card" onClick={() => navigate("/query")}>
              <h2>Total Queries</h2>
              <p>{queryCount}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
