import Nav from "./components/Nav";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { cvExists } from "./lib/cv";

export default function Page() {
  const showCv = cvExists();

  return (
    <>
      <Nav />
      <main>
        <Home showCv={showCv} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer showCv={showCv} />
    </>
  );
}
