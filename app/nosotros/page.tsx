import AboutUs from "../components/AboutUs";
import Footer from "../components/Footer";
import Landing from "../components/Home";
import Navigation from "../components/Navigation";

function Nosotros() {
  return (
    <main>
      <header className="md:px-10 px-5">
        <Navigation />
      </header>
      <AboutUs />
      <Footer />
    </main>
  );
}
export default Nosotros;
