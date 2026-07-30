import { useNavigate } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <h1>Donate Blood Save Lives</h1>

      <p>
        Every donation has the power to save precious lives. Join our community
        of donors and help make a difference today.
      </p>

      <div className="hero-buttons">
        <button className="donate-btn" onClick={() => navigate("/donate")}>
          Become Donor
        </button>

        <button className="request-btn" onClick={() => navigate("/request")}>
          Request Blood
        </button>
      </div>
    </section>
  );
}

export default Hero;
