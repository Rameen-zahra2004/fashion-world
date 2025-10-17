//
import { useState } from "react";
import {
  FaBars,
  FaHome,
  FaUser,
  FaShoppingBag,
  FaTimes,
  FaEnvelope,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Beechtree() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <div className="flex flex-1">
        {/* Sidebar */}
        <div
          className={`${
            sidebarOpen ? "w-48" : "w-16"
          } bg-gray-900 text-white transition-all duration-300 flex flex-col items-center py-4`}
        >
          {/* Sidebar toggle button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-2xl mb-6"
          >
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Icons */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 cursor-pointer">
              <FaHome />
              {sidebarOpen && <span>Home</span>}
            </div>
            <div className="flex items-center gap-3 cursor-pointer">
              <FaUser />
              {sidebarOpen && <span>Profile</span>}
            </div>
            <div className="flex items-center gap-3 cursor-pointer">
              <FaShoppingBag />
              {sidebarOpen && <span>Shop</span>}
            </div>
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setShowContactForm(true)}
            >
              <FaEnvelope />
              {sidebarOpen && <span>Contact</span>}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white shadow p-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">BatchTree</h1>
            <nav className="flex gap-6 text-gray-700 font-semibold">
              <a href="#">Women</a>
              <a href="#">Kids</a>
              <a href="#">Men</a>
              <a href="#">Sale</a>
            </nav>
            <FaShoppingBag className="text-2xl cursor-pointer text-gray-700" />
          </header>

          {/* Hero Section */}
          <section className="p-6 bg-gray-100 flex flex-col items-center">
            <h2 className="text-3xl font-semibold mb-4">
              Welcome to BatchTree
            </h2>
            <img
              src="https://beechtree.pk/cdn/shop/collections/collection_copy.jpg?v=1760533318&width=1920"
              alt="Hero"
              className="rounded-2xl shadow-md w-full max-w-4xl mb-6"
            />
          </section>

          {/* Gallery Section */}
          <section className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
                >
                  <img
                    src={`https://beechtree.pk/cdn/shop/files/SAB07649copy.jpg?v=1760533178&width=533,${i}`}
                    alt="Product"
                    className="rounded-xl mb-3"
                  />
                  <h3 className="font-bold text-lg mb-1">
                    Three-Piece Suit {i + 1}
                  </h3>
                  <p className="text-gray-500 mb-2">
                    Beautifully embroidered outfit with rich fabric.
                  </p>
                  <p className="font-semibold mb-3">Price: $99</p>

                  <div className="flex flex-wrap gap-2">
                    <button className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                      Color
                    </button>
                    <button className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                      Size
                    </button>
                    <button className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                      Fabric
                    </button>
                    <button className="bg-gray-900 text-white px-3 py-1 rounded-lg text-sm">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
          </section>

          {/* Fixed Footer */}
          <footer className="fixed bottom-0 left-0 w-full bg-gray-900 text-white text-center py-3 text-sm shadow-lg">
            © 2025 BatchTree — All Rights Reserved.
          </footer>
        </div>
      </div>

      {/* Contact Form Modal (Animated) */}
      <AnimatePresence>
        {showContactForm && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-lg w-96 relative"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
            >
              <button
                onClick={() => setShowContactForm(false)}
                className="absolute top-2 right-3 text-gray-500 text-xl"
              >
                <FaTimes />
              </button>
              <h2 className="text-xl font-bold mb-4 text-center">Contact Us</h2>
              <form className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="border p-2 rounded-lg"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="border p-2 rounded-lg"
                />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  className="border p-2 rounded-lg"
                ></textarea>
                <button
                  type="submit"
                  className="bg-gray-900 text-white py-2 rounded-lg mt-2 hover:bg-gray-800 transition"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
