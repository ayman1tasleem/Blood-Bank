import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../../firebase";
import Sidebar from "../../Components/Sidebar/Sidebar";
import "./Donor.css";

function Donor() {
  const [donors, setDonors] = useState([]);
  const [search, setSearch] = useState("");
  const [filterGroup, setFilterGroup] = useState("");
  const [filterAvailability, setFilterAvailability] = useState("");

  const fetchDonors = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "donors"));
      const donorList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setDonors(donorList);
    } catch (error) {
      console.error("Error fetching donors:", error);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  const handleAccept = async (id) => {
    await updateDoc(doc(db, "donors", id), { status: "Accepted" });
    fetchDonors();
  };

  const handleReject = async (id) => {
    await updateDoc(doc(db, "donors", id), { status: "Rejected" });
    fetchDonors();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "donors", id));
    fetchDonors();
  };

  const filteredDonors = donors.filter((donor) => {
    const matchesSearch =
      (donor.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (donor.city || "").toLowerCase().includes(search.toLowerCase());

    const matchesGroup = filterGroup === "" || donor.bloodGroup === filterGroup;

    const matchesAvailability =
      filterAvailability === "" || donor.availability === filterAvailability;

    return matchesSearch && matchesGroup && matchesAvailability;
  });

  return (
    <div className="donor">
      <Sidebar />

      <div className="donor-content">
        <div className="donor-header">
          <h1>Registered Donors</h1>
          <div className="filters">
            <input
              type="text"
              placeholder="Search by name or city..."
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

            <select
              value={filterAvailability}
              onChange={(e) => setFilterAvailability(e.target.value)}
            >
              <option value="">All Availability</option>
              <option value="Available">Available</option>
              <option value="Not Available">Not Available</option>
            </select>
          </div>
        </div>

        <div className="donor-body">
          {filteredDonors.map((donor) => (
            <div
              className={`donor-card ${
                donor.status === "Accepted"
                  ? "accepted"
                  : donor.status === "Rejected"
                  ? "rejected"
                  : ""
              }`}
              key={donor.id}
            >
              <h3>{donor.name}</h3>

              <div>
                <span
                  className={`status-badge ${
                    donor.status === "Accepted"
                      ? "status-accepted"
                      : donor.status === "Rejected"
                      ? "status-rejected"
                      : "status-pending"
                  }`}
                >
                  {donor.status || "Pending"}
                </span>
              </div>

              <p>
                <strong>Age:</strong> {donor.age}
              </p>
              <p>
                <strong>CNIC:</strong> {donor.cnic}
              </p>
              <p>
                <strong>Blood Group:</strong> {donor.bloodGroup}
              </p>
              <p>
                <strong>City:</strong> {donor.city}
              </p>
              <p>
                <strong>Phone:</strong> {donor.phone}
              </p>
              <p>
                <strong>Last Donation:</strong>{" "}
                {donor.lastDonationDate || "N/A"}
              </p>
              <p>
                <strong>Availability:</strong>{" "}
                <span
                  className={
                    donor.availability === "Available"
                      ? "available-status"
                      : "unavailable-status"
                  }
                >
                  {donor.availability}
                </span>
              </p>

              {donor.medicalNotes && (
                <p>
                  <strong>Medical Notes:</strong> {donor.medicalNotes}
                </p>
              )}

              <div className="card-buttons">
                <button
                  className="accept-btn"
                  onClick={() => handleAccept(donor.id)}
                >
                  Accept
                </button>

                <button
                  className="reject-btn"
                  onClick={() => handleReject(donor.id)}
                >
                  Reject
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(donor.id)}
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

export default Donor;
