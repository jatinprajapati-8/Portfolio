import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ParticleNetwork from "./components/ParticleNetwork";
import ScrollControls from "./components/ScrollControls";

import Home from "./sections/Home";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Resume from "./sections/Resume";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only rounded-full bg-fg px-4 py-2 text-sm text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        Skip to content
      </a>
      <div className="relative isolate min-h-screen bg-bg text-fg">
        <ScrollControls />
        <ParticleNetwork />

        <div className="relative z-10">
          <Navbar />

          <main
            id="main-content"
            className="mx-auto max-w-6xl px-4 md:px-6"
          >
            <Home />
            <About />
            <Experience />
            <Projects />
            <Resume />
            <Certifications />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
