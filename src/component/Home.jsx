// src/components/Home.jsx
import React from "react";
import profilePic from "../assets/profile2.png";


const Home = () => (
  <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left space-y-6 md:space-y-0 md:space-x-12">
    
    {/* Left side - Text content */}
    <div className="flex-1 space-y-6">
      <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
        AYUSH KUMAR SINGH
      </h1>
      <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto md:mx-0">
        Full Stack Developer & UI/UX Designer
      </p>
      <p className="text-lg text-gray-400 max-w-2xl mx-auto md:mx-0 leading-relaxed">
        Passionate about creating beautiful, functional web applications with modern technologies. 
        I bring ideas to life through clean code and stunning design.
      </p>
    </div>

    {/* Right side - Profile Image */}
    <div className="flex-1 flex justify-center md:justify-end">
      <img 
        src={profilePic}   // 👉 yaha apni image ka path dijiye (public/profile.jpg rakhiye)
        alt="AYUSH KUMAR SINGH" 
        className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg border-4 border-white/20"
      />
    </div>
  </div>
);

export default Home;
