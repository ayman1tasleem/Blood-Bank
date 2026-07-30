import Step1 from "../../assets/Blood-Collection-Procedure-One.png";
import Step2 from "../../assets/Blood-Collection-Procedure-Two.png";
import Step3 from "../../assets/Blood-Collection-Procedure-Three.png";
import Step4 from "../../assets/Blood-Collection-Procedure-Four.png";
import Step5 from "../../assets/Blood-Collection-Procedure-Five.png";
import "./Procedure.css";

function Procedure() {
  const steps = [
    {
      image: Step1,
      title: "Request Generation",
      text: "Request generation or doctor's prescription.",
    },
    {
      image: Step2,
      title: "Blood Testing",
      text: "Patient blood testing for blood group and cross matching.",
    },
    {
      image: Step3,
      title: "Availability Check",
      text: "Storage assessment for availability of blood.",
    },
    {
      image: Step4,
      title: "Cross Matching",
      text: "Blood cross-matched with patient's sample.",
    },
    {
      image: Step5,
      title: "Blood Delivered",
      text: "Blood delivered to the patient attendant.",
    },
  ];

  return (
    <section className="procedure-section">
      <h2>Blood Collection Procedure</h2>

      <p className="procedure-subtitle">
        We follow a structured process to ensure safe and timely blood
        collection and delivery.
      </p>

      <div className="procedure-grid">
        {steps.map((step, index) => (
          <div className="procedure-card" key={index}>
            <img src={step.image} alt={step.title} />
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Procedure;
