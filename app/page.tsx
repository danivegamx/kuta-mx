import Navigation from "../app/components/Navigation";
import Footer from "../app/components/Footer";

import "../styles/styles.sass";
import { getHomePageData } from "../app/api";
import Landing from "../app/components/Home";
import webPaws from "../assets/web-paw-background.png";
import Hero from "./components/Hero";

async function Home() {
  const data = (await getHomePageData()) || [];
  const { objects } = data;
  const { metadata } = objects[0];
  const sectionsLength = Object.keys(metadata).length - 4;
  const sections = [];
  for (let i = 1; i <= sectionsLength; i++) {
    const section = metadata[`seccion_${i}`];
    sections.push(section);
  }
  return (
    <main>
      <div className="bg-yellow bg-center bg-[url('../assets/web-paw-background.png')] p-5 md:px-10 md:py-8 sm:p-[30px] flex flex-col gap-5">
        <div className="max-w-7xl mx-auto w-full">
          <Navigation />
        </div>
        <Hero />
      </div>
      <Landing />
      <Footer isPurple />
    </main>
  );
}

export default Home;
