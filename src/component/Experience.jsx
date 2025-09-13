import React from "react";
const Experience = () => (
  <div className="space-y-8">
    {[
      {
        title: "Senior Full Stack Developer",
        company: "Tech Solutions Inc.",
        period: "2022 - Present",
        description: "Led development of multiple client projects using React, Node.js, and cloud technologies. Mentored junior developers and implemented best practices."
      },
      {
        title: "Frontend Developer",
        company: "Digital Agency Co.",
        period: "2020 - 2022",
        description: "Built responsive web applications and collaborated with design teams to create pixel-perfect user interfaces using React and modern CSS frameworks."
      },
      {
        title: "Junior Developer",
        company: "StartUp Ventures",
        period: "2019 - 2020",
        description: "Started my professional journey building features for web applications and learning industry best practices in an agile environment."
      }
    ].map((exp, index) => (
      <div key={index} className="border-l-4 border-blue-500 pl-6 relative">
        <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-2 top-6"></div>
        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
        <p className="text-blue-400 font-medium">{exp.company}</p>
        <p className="text-sm text-gray-400 mb-2">{exp.period}</p>
        <p className="text-gray-300">{exp.description}</p>
      </div>
    ))}
  </div>
);

export default Experience;
