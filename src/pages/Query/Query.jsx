import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../../firebase";
import Sidebar from "../../Components/Sidebar/Sidebar";
import "./Query.css";

function Query() {
  const [queries, setQueries] = useState([]);
  const [filterSolved, setFilterSolved] = useState("all");

  const fetchQueries = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "queries"));
      const queryList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setQueries(queryList);
    } catch (error) {
      console.error("Error fetching queries:", error);
    }
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  const handleSolve = async (id, currentStatus) => {
    await updateDoc(doc(db, "queries", id), {
      solved: !currentStatus,
    });
    fetchQueries();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "queries", id));
    fetchQueries();
  };

  const filteredQueries = queries.filter((q) => {
    if (filterSolved === "solved") return q.solved === true;
    if (filterSolved === "unsolved") return !q.solved;
    return true;
  });

  return (
    <div className="query">
      <Sidebar />

      <div className="query-content">
        <div className="query-header">
          <h1>User Queries</h1>
          <div className="filters">
            <select
              value={filterSolved}
              onChange={(e) => setFilterSolved(e.target.value)}
            >
              <option value="all">All Queries</option>
              <option value="unsolved">Pending Queries</option>
              <option value="solved">Solved Queries</option>
            </select>
          </div>
        </div>

        <div className="query-body">
          {filteredQueries.map((q) => (
            <div
              key={q.id}
              className={`query-card ${q.solved ? "solved" : ""}`}
            >
              <h3>{q.userName || "User Query"}</h3>

              <p>
                <strong>Email:</strong> {q.email}
              </p>

              <p>
                <strong>Message:</strong> {q.query}
              </p>

              <div className="card-buttons">
                <button
                  className={q.solved ? "solved-btn" : "solve-btn"}
                  onClick={() => handleSolve(q.id, q.solved)}
                >
                  {q.solved ? "✔ Solved" : "Mark Solved"}
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(q.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Query;
