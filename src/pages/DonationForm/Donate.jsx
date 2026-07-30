import { useState } from "react";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "../../firebase";
import Navbar from "../../Components/Navbar/Navbar";
import "./Donate.css";

function Donate() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [cnic, setCnic] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [lastDonationDate, setLastDonationDate] = useState("");
  const [medicalNotes, setMedicalNotes] = useState("");
  const [availability, setAvailability] = useState("Available");

  const handleDonate = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert("Please log in to submit a donor registration.");
      return;
    }

    // Required fields
    if (!name || !age || !bloodGroup || !phone || !city || !cnic) {
      alert("Please fill all required fields");
      return;
    }

    try {
      // Check active records safely
      const donorQuery = query(
        collection(db, "donors"),
        where("userEmail", "==", user.email),
        where("completed", "==", false)
      );

      const donorSnapshot = await getDocs(donorQuery);

      if (!donorSnapshot.empty) {
        alert(
          "You already have an active donor registration. Please wait until it is completed."
        );
        return;
      }

      // Validations
      const nameRegex = /^[A-Za-z\s]+$/;
      if (!nameRegex.test(name)) {
        alert("Name should only contain letters");
        return;
      }

      const phoneRegex = /^[0-9]+$/;
      if (!phoneRegex.test(phone)) {
        alert("Phone number should only contain numbers");
        return;
      }

      const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
      const cleanCnic = cnic.trim();

      if (!cnicRegex.test(cleanCnic)) {
        alert("CNIC format should be 12345-1234567-1");
        return;
      }

      if (Number(age) < 18 || Number(age) > 65) {
        alert("Age must be between 18 and 65");
        return;
      }

      await addDoc(collection(db, "donors"), {
        name,
        age: Number(age),
        cnic: cleanCnic,
        bloodGroup,
        phone,
        city,
        lastDonationDate,
        medicalNotes,
        availability,
        completed: false,
        userEmail: user.email,
        status: "Pending",
        createdAt: new Date(),
      });

      alert("Donor Registered Successfully");

      setName("");
      setAge("");
      setCnic("");
      setBloodGroup("");
      setPhone("");
      setCity("");
      setLastDonationDate("");
      setMedicalNotes("");
      setAvailability("Available");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="donate">
      <Navbar />

      <div className="donate-page">
        <h1>Become a Blood Donor</h1>
        <p className="donate-subtitle">
          Your donation can save lives. Register yourself as a donor.
        </p>

        <div className="donate-form">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <input
            type="text"
            placeholder="CNIC (xxxxx-xxxxxxx-x)"
            value={cnic}
            onChange={(e) => setCnic(e.target.value)}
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
            type="date"
            value={lastDonationDate}
            onChange={(e) => setLastDonationDate(e.target.value)}
          />

          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
          >
            <option value="Available">Available</option>
            <option value="Not Available">Not Available</option>
          </select>

          <textarea
            placeholder="Medical Notes (Optional)"
            value={medicalNotes}
            onChange={(e) => setMedicalNotes(e.target.value)}
          ></textarea>

          <button onClick={handleDonate}>Register Donor</button>
        </div>
      </div>
    </div>
  );
}

export default Donate;
