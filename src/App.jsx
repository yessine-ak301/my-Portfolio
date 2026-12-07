import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Stack from "./components/Stack";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./components/Nav.css";
import "./components/Hero.css";
import "./components/Stack.css";
import "./components/Experience.css";
import "./components/Projects.css";
import "./components/Education.css";
import "./components/Contact.css";
import "./components/Footer.css";
import Expertise from "./components/Expertise";
import Skills from "./components/Skills";

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Expertise />
        <Skills />
        <Stack />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
