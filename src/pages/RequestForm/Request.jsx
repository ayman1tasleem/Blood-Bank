import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../../firebase";
import Navbar from "../../Components/Navbar/Navbar";
import "./Request.css";

function Request() {
  const [patientName, setPatientName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [hospital, setHospital] = useState("");

  const handleRequest = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Please log in to submit a request.");
      return;
    }

    if (!patientName || !bloodGroup || !phone || !city || !hospital) {
      alert("Please fill all fields");
      return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(patientName)) {
      alert("Patient name should only contain letters");
      return;
    }

    const phoneRegex = /^[0-9]+$/;
    if (!phoneRegex.test(phone)) {
      alert("Phone number should only contain numbers");
      return;
    }

    const textRegex = /^[A-Za-z\s]+$/;
    if (!textRegex.test(city)) {
      alert("City should only contain letters");
      return;
    }

    if (!textRegex.test(hospital)) {
      alert("Hospital name should only contain letters");
      return;
    }

    try {
      await addDoc(collection(db, "requests"), {
        patientName,
        bloodGroup,
        phone,
        city,
        hospital,
        userEmail: user.email,
        status: "Pending",
        createdAt: new Date(),
      });

      alert("Request Registered Successfully");

      setPatientName("");
      setBloodGroup("");
      setPhone("");
      setCity("");
      setHospital("");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="request">
      <Navbar />

      <div className="request-page">
        <h1>Request Blood</h1>
        <p className="request-subtitle">
          Fill out the form below to request blood for a patient.
        </p>

        <div className="request-form">
          <input
            type="text"
            placeholder="Patient Name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />

          <select
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          >
            <option value="">Select Blood Group</option>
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
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <input
            type="text"
            placeholder="Hospital Name"
            value={hospital}
            onChange={(e) => setHospital(e.target.value)}
          />

          <button onClick={handleRequest}>Submit Request</button>
        </div>
      </div>
    </div>
  );
}

export default Request;
