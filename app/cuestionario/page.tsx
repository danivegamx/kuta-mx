import { Suspense } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

import "./styles.sass";
import "../adopciones/styles.sass";
import Questionnaire from "./components/cuestionario";

const Cuestionario = () => {
  return (
    <Suspense>
      <main className="questionnaire-main relative">
        <div className="md:px-10 pt-8 px-5 overflow-visible z-50">
          <Navigation isAdoption />
        </div>
        <Questionnaire />
        <Footer />
      </main>
    </Suspense>
  );
};

export default Cuestionario;
