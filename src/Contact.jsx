import React, { useState } from "react";
import Footer from "./Footer";

export default function Contact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center p-6">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-lg hover:bg-yellow-600 transition mb-6"
      >
        {isOpen ? "Close Contact Form" : "Open Contact Form"}
      </button>

      {/* Animated Dropdown Form */}
      <div
        className={`overflow-hidden w-full max-w-lg transition-all duration-500 ${
          isOpen ? "max-h-[1000px]" : "max-h-0"
        }`}
      >
        <form className="bg-gray-800 shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold text-[#b4b424] mb-4 text-center">
            Get in Touch
          </h2>

          <div className="mb-4">
            <label className="block text-yellow-400 font-semibold mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 rounded-lg border border-gray-700 bg-gray-900 text-yellow-50 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-yellow-400 font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 rounded-lg border border-gray-700 bg-gray-900 text-yellow-50 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-yellow-400 font-semibold mb-2">
              Message
            </label>
            <textarea
              placeholder="Your Message"
              className="w-full px-4 py-2 rounded-lg border border-gray-700 bg-gray-900 text-yellow-50 h-32 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            ></textarea>
          </div>

          <button className="w-full bg-yellow-500 text-gray-900 font-bold px-4 py-2 rounded-lg hover:bg-yellow-600 transition">
            Send Message
          </button>
        </form>
      </div>

      {/* Optional Contact Info */}
      <div className="mt-6 text-yellow-400 text-center">
        <p>📞 +123 456 7890</p>
        <p>✉ contact@example.com</p>
        <p>📍 Your City, Country</p>
      </div>
      <Footer />
    </div>
  );
}
