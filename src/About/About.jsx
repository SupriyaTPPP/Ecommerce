import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-6 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
        About Us
      </h1>

      <p className="text-lg text-gray-600 max-w-3xl text-center leading-relaxed">
        Welcome to our About Page! We are dedicated to providing the best
        services and ensuring customer satisfaction. Our goal is to innovate,
        grow, and deliver high-quality solutions that make your experience
        better every day.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-14 max-w-5xl w-full">
        <div className="p-6 shadow-lg rounded-2xl bg-gray-50 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Our Vision</h2>
          <p className="text-gray-600 text-sm">
            To become a trusted brand recognized for commitment and excellence.
          </p>
        </div>

        <div className="p-6 shadow-lg rounded-2xl bg-gray-50 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Our Mission</h2>
          <p className="text-gray-600 text-sm">
            To deliver innovative, customer-focused solutions that create value.
          </p>
        </div>

        <div className="p-6 shadow-lg rounded-2xl bg-gray-50 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Our Values</h2>
          <p className="text-gray-600 text-sm">
            Integrity, teamwork, creativity, and continuous improvement.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;