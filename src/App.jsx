import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Certifications from "./pages/Certifications";

const App = () => {
  return (
    <div>
      <Navbar />

      <section id="home">
        <Home />
      </section>
      <section id="projects">
        <Projects />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="certifications">
        <Certifications />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  );
};

export default App;
