import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./About.css";

function About() {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <section className="why-donate" id="about">
      <h2>Why Donate?</h2>

      <p className="why-text">
        One blood donation can save multiple lives and bring hope to patients in
        need.
      </p>

      <div className="donate-cards">
        <div className="donate-card">
          <h3>Save Lives</h3>
          <p>
            Your donation can help patients undergoing surgeries and medical
            treatments.
          </p>
        </div>

        <div className="donate-card">
          <h3>Emergency Support</h3>
          <p>
            Blood donations provide immediate support during medical
            emergencies.
          </p>
        </div>

        <div className="donate-card">
          <h3>Be a Hero Today</h3>
          <p>
            A few minutes of your time can become someone's second chance at
            life.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
