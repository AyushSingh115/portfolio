// src/App.jsx
import { useState, useEffect } from "react";

// Components
import Home from "./component/Home";
import About from "./component/About";
import Skill from "./component/Skill";
import Experience from "./component/Experience";
import Project from "./component/Project";
import Education from "./component/Education";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";

export default function App() {
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    const onScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden text-white">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-black -z-50" />

      {/* Mouse Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 -z-20 opacity-30"
        style={{
          background: `radial-gradient(circle 300px at ${mouse.x}% ${mouse.y}%, rgba(96,165,250,0.15), transparent 50%)`,
        }}
      />

      {/* Main Content */}
      <div
        className="relative z-10 min-h-screen"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        {/* Navbar */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <Navbar />
          </div>
        </div>

        {/* Sections */}
        <div className="pt-24 max-w-6xl mx-auto px-6 space-y-12">
          <section
            id="home"
            className="bg-white/5 backdrop-blur-lg p-12 rounded-3xl min-h-[80vh] flex items-center shadow-xl"
          >
            <div className="w-full">
              <Home />
               
            </div>
          </section>

          <section id="about" className="bg-white/5 backdrop-blur-lg p-12 rounded-3xl shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-8">About Me</h2>
            <About />
          </section>

          <section id="skills" className="bg-white/5 backdrop-blur-lg p-12 rounded-3xl shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-8">Skills</h2>
            <Skill />
          </section>

          <section id="experience" className="bg-white/5 backdrop-blur-lg p-12 rounded-3xl shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-8">Experience</h2>
            <Experience />
          </section>

          <section id="projects" className="bg-white/5 backdrop-blur-lg p-12 rounded-3xl shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-8">Projects</h2>
            <Project />
          </section>

          <section id="education" className="bg-white/5 backdrop-blur-lg p-12 rounded-3xl shadow-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-8">Education</h2>
            <Education />
          </section>

          <section 
           id="contact" 
           className="bg-white/5 backdrop-blur-lg p-12 rounded-3xl shadow-xl min-h-screen"
          >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-8">Get In Touch</h2>
          <Contact />
           </section>


          {/* Footer */}
          <footer className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl shadow-xl">
            <Footer />
          </footer>
        </div>
      </div>
    </div>
  );
}