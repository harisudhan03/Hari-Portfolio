import About from "./components/About";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import { Resume } from "./components/Resume";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Book from "./components/Book";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";


function App() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false, // scroll up pannina repeat aaga vendam
    });
    setTimeout(() => {
      AOS.refresh();
    }, 300);
  }, []);

  return (
    <div
      className="bg-[#0F172A] text-[#CBD5E1]"
    >
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Project />
      <Resume />
      <Book />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

export default App
