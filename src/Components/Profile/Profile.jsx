import { useEffect, useState, useCallback } from "react";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import Navbar from "../../Components/Navbar/Navbar";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Edit states
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editCnic, setEditCnic] = useState("");
  const [editBloodGroup, setEditBloodGroup] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editCity, setEditCity] = useState("");
  const [editLastDonationDate, setEditLastDonationDate] = useState("");
  const [editAvailability, setEditAvailability] = useState("");
  const [editMedicalNotes, setEditMedicalNotes] = useState("");

  const fetchUserData = useCallback(async (currentUser) => {
    if (!currentUser) return;

    try {
      const donorQuery = query(
        collection(db, "donors"),
        where("userEmail", "==", currentUser.email)
      );
      const donorSnapshot = await getDocs(donorQuery);
      const donorList = donorSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setDonors(donorList);

      const requestQuery = query(
        collection(db, "requests"),
        where("userEmail", "==", currentUser.email)
      );
      const requestSnapshot = await getDocs(requestQuery);
      const requestList = requestSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRequests(requestList);
    } catch (error) {
      console.error("Error fetching records: ", error);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchUserData(currentUser);
      }
    });
    return () => unsubscribe();
  }, [fetchUserData]);

  const maskCNIC = (cnic) => {
    if (!cnic) return "";
    const clean = cnic.replace(/\D/g, "");
    if (clean.length === 13) {
      return `*****-${clean.slice(5, 12)}-${clean.slice(12)}`;
    }
    return cnic;
  };

  const handleEdit = (donor) => {
    setEditingId(donor.id);
    setEditName(donor.name || "");
    setEditAge(donor.age || "");
    setEditCnic(donor.cnic || "");
    setEditBloodGroup(donor.bloodGroup || "");
    setEditCity(donor.city || "");
    setEditPhone(donor.phone || "");
    setEditLastDonationDate(donor.lastDonationDate || "");
    setEditMedicalNotes(donor.medicalNotes || "");
    setEditAvailability(donor.availability || "Available");
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const handleSave = async (id) => {
    try {
      await updateDoc(doc(db, "donors", id), {
        name: editName,
        age: Number(editAge),
        cnic: editCnic,
        bloodGroup: editBloodGroup,
        city: editCity,
        phone: editPhone,
        lastDonationDate: editLastDonationDate,
        medicalNotes: editMedicalNotes,
        availability: editAvailability,
      });

      alert("Profile Updated Successfully");
      setEditingId(null);
      fetchUserData(user);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="profile-page">
        <h1>My Profile</h1>

        {/* Account Info Card */}
        <div className="profile-card">
          <div className="profile-avatar">
            {user?.email ? user.email.charAt(0).toUpperCase() : "U"}
          </div>

          <h2>Account Information</h2>
          <p>
            <strong>Email:</strong> {user?.email || "Not logged in"}
          </p>
        </div>

        {/* Donor Records */}
        <h2 className="section-title">My Donor Records</h2>

        <div className="records-container">
          {donors.length > 0 ? (
            donors.map((donor) => (
              <div className="record-card" key={donor.id}>
                {editingId === donor.id ? (
                  <>
                    <input
                      type="text"
                      value={editName}
                      placeholder="Name"
                      onChange={(e) => setEditName(e.target.value)}
                    />

                    <input
                      type="number"
                      value={editAge}
                      placeholder="Age"
                      onChange={(e) => setEditAge(e.target.value)}
                    />

                    <input
                      type="text"
                      value={editCnic}
                      placeholder="CNIC"
                      onChange={(e) => setEditCnic(e.target.value)}
                    />

                    <select
                      value={editBloodGroup}
                      onChange={(e) => setEditBloodGroup(e.target.value)}
                    >
                      <option>A+</option>
                      <option>A-</option>
                      <option>B+</option>
                      <option>B-</option>
                      <option>AB+</option>
                      <option>AB-</option>
                      <option>O+</option>
                      <option>O-</option>
                    </select>

                    <input
                      type="text"
                      value={editCity}
                      placeholder="City"
                      onChange={(e) => setEditCity(e.target.value)}
                    />

                    <input
                      type="text"
                      value={editPhone}
                      placeholder="Phone"
                      onChange={(e) => setEditPhone(e.target.value)}
                    />

                    <input
                      type="date"
                      value={editLastDonationDate}
                      onChange={(e) => setEditLastDonationDate(e.target.value)}
                    />

                    <select
                      value={editAvailability}
                      onChange={(e) => setEditAvailability(e.target.value)}
                    >
                      <option value="Available">Available</option>
                      <option value="Not Available">Not Available</option>
                    </select>

                    <textarea
                      value={editMedicalNotes}
                      placeholder="Medical Notes"
                      onChange={(e) => setEditMedicalNotes(e.target.value)}
                    ></textarea>

                    <div className="btn-group">
                      <button
                        className="save-btn"
                        onClick={() => handleSave(donor.id)}
                      >
                        Save
                      </button>
                      <button className="cancel-btn" onClick={handleCancel}>
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h3>{donor.name}</h3>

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
                      <strong>CNIC:</strong> {maskCNIC(donor.cnic)}
                    </p>

                    <p>
                      <strong>Availability:</strong> {donor.availability}
                    </p>

                    <div>
                      <span
                        className={`status-badge ${
                          donor.status === "Accepted"
                            ? "accepted"
                            : donor.status === "Rejected"
                            ? "rejected"
                            : "pending"
                        }`}
                      >
                        {donor.status || "Pending"}
                      </span>
                    </div>

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(donor)}
                    >
                      Edit Profile
                    </button>
                  </>
                )}
              </div>
            ))
          ) : (
            <p>No donor records found.</p>
          )}
        </div>

        {/* Request Records */}
        <h2 className="section-title">My Blood Requests</h2>

        <div className="records-container">
          {requests.length > 0 ? (
            requests.map((request) => (
              <div className="record-card" key={request.id}>
                <h3>{request.patientName}</h3>

                <p>
                  <strong>Blood Group:</strong> {request.bloodGroup}
                </p>

                <p>
                  <strong>City:</strong> {request.city}
                </p>

                <p>
                  <strong>Hospital:</strong> {request.hospital}
                </p>

                <div>
                  <span
                    className={`status-badge ${
                      request.status === "Accepted"
                        ? "accepted"
                        : request.status === "Rejected"
                        ? "rejected"
                        : "pending"
                    }`}
                  >
                    {request.status || "Pending"}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p>No blood requests found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
