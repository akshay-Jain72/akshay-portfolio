import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Education from "./components/Education";
import Internship from "./components/Internship";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Education />
        <Internship />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;