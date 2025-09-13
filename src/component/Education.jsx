import React from "react";

const Education = () => (
  <div className="space-y-6">
    {[
      {
        degree: "Bachelor of Science in Computer Science",
        school: "University of Technology",
        period: "2015 - 2019",
        description: "Graduated with honors, specializing in software engineering and web development."
      },
      {
        degree: "Full Stack Web Development Bootcamp",
        school: "Code Academy",
        period: "2019",
        description: "Intensive 6-month program covering modern web development technologies and best practices."
      }
    ].map((edu, index) => (
      <div key={index} className="glass-card p-6 rounded-xl">
        <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
        <p className="text-blue-400 font-medium">{edu.school}</p>
        <p className="text-sm text-gray-400 mb-2">{edu.period}</p>
        <p className="text-gray-300">{edu.description}</p>
      </div>
    ))}
  </div>
);

export default Education;