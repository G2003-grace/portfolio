import { useEffect } from "react";
import Navbar from "./composants/Navbar";
import Home from "./composants/Home";
import About from "./composants/About";
import Competences from "./composants/Competences";
import Experiences from "./composants/Experiences";
import Projets from "./composants/Projets";
import Contact from "./composants/Contact";
import Footer from "./composants/Footer";

function App() {
  // Apparition des éléments .fade au défilement
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".fade");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <Home />
        <About />
        <Competences />
        <Experiences />
        <Projets />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
