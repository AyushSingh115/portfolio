import React from "react";

const Project = () => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[
      {
        title: "E-Commerce Platform",
        description: "Full-stack e-commerce solution with payment integration, admin dashboard, and real-time inventory management.",
        tech: ["React", "Node.js", "MongoDB", "Stripe"],
        image: "🛒"
      },
      {
        title: "Social Media Dashboard",
        description: "Analytics dashboard for social media management with real-time data visualization and scheduling features.",
        tech: ["React", "D3.js", "Express", "PostgreSQL"],
        image: "📊"
      },
      {
        title: "Mobile Banking App",
        description: "Secure mobile banking application with biometric authentication and real-time transaction processing.",
        tech: ["React Native", "Node.js", "AWS", "MongoDB"],
        image: "💳"
      }
    ].map((project, index) => (
      <div key={index} className="glass-card p-6 rounded-xl hover:scale-105 transition-transform duration-300">
        <div className="text-6xl mb-4 text-center">{project.image}</div>
        <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-gray-300 mb-4 text-sm leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, techIndex) => (
            <span key={techIndex} className="bg-blue-500 bg-opacity-20 text-blue-300 px-3 py-1 rounded-full text-xs">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          <button className="btn-primary px-4 py-2 rounded-lg text-sm font-medium flex-1">
            View Demo
          </button>
          <button className="glass-card px-4 py-2 rounded-lg text-sm font-medium hover:bg-white hover:bg-opacity-10">
            Code
          </button>
        </div>
      </div>
    ))}
  </div>
);
export default Project;
