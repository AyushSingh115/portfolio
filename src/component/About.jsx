import React from "react";
const About = () => (
  <div className="space-y-6">
    <p className="text-lg text-gray-300 leading-relaxed">
      I'm a passionate full-stack developer with 3+ years of experience building scalable web applications. 
      My journey started with curiosity about how websites work, and has evolved into a deep love for creating 
      digital experiences that make a difference.
    </p>
    <p className="text-lg text-gray-300 leading-relaxed">
      When I'm not coding, you'll find me exploring new technologies, contributing to open source projects, 
      or sharing my knowledge through technical blog posts. I believe in continuous learning and staying 
      up-to-date with the latest industry trends.
    </p>
    <div className="grid md:grid-cols-3 gap-6 pt-6">
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-400">50+</div>
        <div className="text-gray-400">Projects Completed</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-purple-400">3+</div>
        <div className="text-gray-400">Years Experience</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-pink-400">25+</div>
        <div className="text-gray-400">Happy Clients</div>
      </div>
    </div>
  </div>
);


export default About;
