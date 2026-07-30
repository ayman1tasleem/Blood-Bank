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
import "./Requestor.css";

function Requestor() {
  const [requestors, setRequestors] = useState([]);
  const [search, setSearch] = useState("");
  const [filterGroup, setFilterGroup] = useState("");

  const fetchRequestors = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "requests"));
      const requestorList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRequestors(requestorList);
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
  };

  useEffect(() => {
    fetchRequestors();
  }, []);

  const handleAccept = async (id) => {
    await updateDoc(doc(db, "requests", id), { status: "Accepted" });
    fetchRequestors();
  };

  const handleReject = async (id) => {
    await updateDoc(doc(db, "requests", id), { status: "Rejected" });
    fetchRequestors();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "requests", id));
    fetchRequestors();
  };

  const filteredRequests = requestors.filter((requestor) => {
    const matchesSearch =
      (requestor.patientName || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (requestor.city || "").toLowerCase().includes(search.toLowerCase());

    const matchesGroup =
      filterGroup === "" || requestor.bloodGroup === filterGroup;

    return matchesSearch && matchesGroup;
  });

  return (
    <div className="requestor">
      <Sidebar />

      <div className="requestor-content">
        <div className="requestor-header">
          <h1>Registered Requests</h1>
          <div className="filters">
            <input
              type="text"
              placeholder="Search by patient or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filterGroup}
              onChange={(e) => setFilterGroup(e.target.value)}
            >
              <option value="">All Blood Groups</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>
          </div>
        </div>

        <div className="requestor-body">
          {filteredRequests.map((requestor) => (
            <div
              className={`requestor-card ${
                requestor.status === "Accepted"
                  ? "accepted"
                  : requestor.status === "Rejected"
                  ? "rejected"
                  : ""
              }`}
              key={requestor.id}
            >
              <h3>{requestor.patientName}</h3>

              <div>
                <span
                  className={`status-badge ${
                    requestor.status === "Accepted"
                      ? "status-accepted"
                      : requestor.status === "Rejected"
                      ? "status-rejected"
                      : "status-pending"
                  }`}
                >
                  {requestor.status || "Pending"}
                </span>
              </div>

              <p>
                <strong>Blood Group:</strong> {requestor.bloodGroup}
              </p>
              <p>
                <strong>Phone:</strong> {requestor.phone}
              </p>
              <p>
                <strong>City:</strong> {requestor.city}
              </p>
              <p>
                <strong>Hospital:</strong> {requestor.hospital}
              </p>

              <div className="card-buttons">
                <button
                  className="accept-btn"
                  onClick={() => handleAccept(requestor.id)}
                >
                  Accept
                </button>

                <button
                  className="reject-btn"
                  onClick={() => handleReject(requestor.id)}
                >
                  Reject
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(requestor.id)}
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

export default Requestor;
