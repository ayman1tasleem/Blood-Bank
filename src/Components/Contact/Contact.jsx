import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";
import "./Contact.css";

function Contact() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContact = async (e) => {
    e.preventDefault();

    if (!userName.trim() || !email.trim() || !query.trim()) {
      alert("Please fill out all contact fields.");
      return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(userName)) {
      alert("Name should only contain letters");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      await addDoc(collection(db, "queries"), {
        userName: userName.trim(),
        email: email.trim(),
        query: query.trim(),
        completed: false,
        createdAt: new Date(),
      });

      alert("Message Sent Successfully");
      setUserName("");
      setEmail("");
      setQuery("");
    } catch (error) {
      alert(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <h2>Contact Us</h2>

      <p className="contact-text">
        Have questions or need assistance? We'd love to hear from you.
      </p>

      <form className="contact-form" onSubmit={handleContact}>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Write Your Query Here..."
          rows="6"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        ></textarea>

        <button className="send-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>

        <div className="contact-info">
          <p>
            <strong>Phone : </strong>
            +92-300-1234567
          </p>

          <p>
            <strong>Email : </strong>
            bloodbank@gmail.com
          </p>

          <p>
            <strong>Location : </strong>
            Karachi, Pakistan
          </p>
        </div>
      </form>
    </section>
  );
}

export default Contact;
