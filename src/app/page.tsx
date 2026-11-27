import About from "./components/About";
import Background from "./components/Background";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProjectShowcase from "./components/ProjectShowcase";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <>
      <Background />
      <Navbar />
      <Hero />
      <main>
        <About />
        <Skills />
        <ProjectShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
