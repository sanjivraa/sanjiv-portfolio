import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./components/Footer"; // ✅ ADD THIS


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Skills/>
      <Projects/>
      <Education/>
      <Contact/>
      <Footer /> {/* ✅ ALWAYS LAST */}
    </main>
  );
}