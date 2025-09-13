import React from "react";

const Skill = () => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[
      { name: "React.js", level: 90, color: "from-blue-400 to-blue-600" },
      { name: "Node.js", level: 85, color: "from-green-400 to-green-600" },
      { name: "Python", level: 88, color: "from-yellow-400 to-orange-500" },
      { name: "TypeScript", level: 82, color: "from-blue-500 to-indigo-600" },
      { name: "MongoDB", level: 75, color: "from-green-500 to-teal-600" },
      { name: "AWS", level: 70, color: "from-orange-400 to-red-500" }
    ].map((skill, index) => (
      <div key={index} className="glass-card p-6 rounded-xl">
        <div className="flex justify-between items-center mb-3">
          <span className="font-semibold text-white">{skill.name}</span>
          <span className="text-sm text-gray-400">{skill.level}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
            style={{ width: `${skill.level}%` }}
          />
        </div>
      </div>
    ))}
  </div>
);


export default Skill;
