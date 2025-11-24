import React from "react";
import hero from '../../assets/pexels-shvetsa-3727509.jpg'

const Hero = () => {
  return (
    <section className="relative w-full h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Hero Background"
          className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto flex flex-col justify-center items-center h-full text-center px-4 md:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
         Find Your Dream Job
        </h1>
        <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl">
           Browse thousands of jobs tailored to your skills and preferences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
          <input
            type="text"
            placeholder="Job title or keyword"
            className="px-4 text-white
             py-3 rounded-lg w-full border border-indigo-400 sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-indigo-500 transition w-full sm:w-auto">
            Search Jobs
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
