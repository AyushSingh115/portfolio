import React from "react";

const Footer = () => (
  <div className="text-center space-y-4">
    <div className="flex justify-center space-x-6">
      {[
        { name: 'GitHub', icon: '🔗' },
        { name: 'LinkedIn', icon: '💼' },
        { name: 'Twitter', icon: '🐦' },
        { name: 'Instagram', icon: '📸' }
      ].map((social, index) => (
        <button key={index} className="w-12 h-12 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition-colors duration-300">
          <span className="text-xl">{social.icon}</span>
        </button>
      ))}
    </div>
    <p className="text-gray-400">
      © 2025 John Developer. All rights reserved.
    </p>
  </div>
);

export default Footer;
