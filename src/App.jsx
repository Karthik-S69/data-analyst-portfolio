
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function App() {
  return (
    <main className="min-h-screen bg-[#101827] text-[#F4F1E8]">
      <Navbar />
      <Hero />
      <About /> 
      <Skills />  
      <Education /> 
      <Certifications />
      <Projects />
      <Contact />
    </main>
  );
}

export default App;
