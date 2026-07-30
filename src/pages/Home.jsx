import Navbar from "../Components/Navbar/Navbar.jsx";
import Hero from "../Components/Hero/Hero.jsx";
import About from "../Components/About/About.jsx";
import Procedure from "../Components/BloodProcedure/Procedure.jsx";
import Table from "../Components/Table/Table.jsx";
import Contact from "../Components/Contact/Contact.jsx";
import Footer from "../Components/Footer/Footer.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Procedure />
      <Table />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;
