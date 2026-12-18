import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import CaseStudies from "./components/CaseStudies";
import Trading from "./components/Trading";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Experience />
      <CaseStudies />
      <Trading />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
