import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-6 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
        Contact Us
      </h1>

      <p className="text-lg text-gray-600 max-w-2xl text-center leading-relaxed">
        Have questions or need support? Feel free to contact us anytime.  
        We're here to assist you!
      </p>

      <div className="mt-12 w-full max-w-xl bg-gray-50 shadow-lg rounded-2xl p-8">
        <form className="flex flex-col gap-5">
          
          {/* Name */}
          <div className="flex flex-col text-left">
            <label className="font-semibold text-gray-700 mb-1">
              Your Name
            </label>
            <input
              type="text"
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col text-left">
            <label className="font-semibold text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your email"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col text-left">
            <label className="font-semibold text-gray-700 mb-1">
              Message
            </label>
            <textarea
              className="border rounded-lg px-4 py-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Write your message..."
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;