import "./Table.css";

function Table() {
  return (
    <section className="compatibility">
      <h2>Blood Compatibility</h2>

      <p className="compatibility-text">
        Learn which blood groups can safely donate blood and help save precious
        lives.
      </p>

      <div className="compatibility-container">
        <div className="compatibility-row">
          <span>O+</span>
          <span>→</span>
          <span>O+ A+ B+ AB+</span>
        </div>

        <div className="compatibility-row">
          <span>A+</span>
          <span>→</span>
          <span>A+ AB+</span>
        </div>

        <div className="compatibility-row">
          <span>B+</span>
          <span>→</span>
          <span>B+ AB+</span>
        </div>

        <div className="compatibility-row special">
          <span>AB+</span>
          <span>→</span>
          <span>Universal Recipient</span>
        </div>

        <div className="compatibility-row special">
          <span>O-</span>
          <span>→</span>
          <span>Universal Donor</span>
        </div>

        <div className="compatibility-row">
          <span>A-</span>
          <span>→</span>
          <span>A+ A- AB+ AB-</span>
        </div>

        <div className="compatibility-row">
          <span>B-</span>
          <span>→</span>
          <span>B+ B- AB+ AB-</span>
        </div>

        <div className="compatibility-row">
          <span>AB-</span>
          <span>→</span>
          <span>AB+ AB-</span>
        </div>
      </div>
    </section>
  );
}

export default Table;
