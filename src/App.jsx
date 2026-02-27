import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ParticlesBackground from "./components/ParticlesBackground";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Internships from "./components/Internships";
import Workshops from "./components/Workshops";
import ProjectCertificates from "./components/ProjectCertificates";
import Footer from "./components/Footer";



function App() {
  return (
    <div className="pt-20">
   {/* <div className="relative bg-[#0a0f1c] text-white"> */}
      <ParticlesBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Internships />
      <Workshops />
      <ProjectCertificates />
      <Footer />

    </div>
  );
}

export default App;