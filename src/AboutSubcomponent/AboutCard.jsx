import React from "react";

function AboutCard({ title, description }) {
  return (
    <div className="p-6 bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-300 mt-2">{description}</p>
    </div>
  );
}

export default AboutCard;
