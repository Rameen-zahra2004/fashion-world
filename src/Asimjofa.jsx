// export default function Asimjofa() {
//   return (
//     <div>
//       <h1>Asim jofa</h1>
//     </div>
//   );
// }
// src/AsimJofa.jsx
import React, { useEffect, useState, useRef } from "react";
import {
  FaSearch,
  FaShoppingBag,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

/**
 * Single-file Asim Jofa brand page
 * - Requires Tailwind CSS in the project
 * - Save as src/AsimJofa.jsx and import in App.jsx
 */

const carouselImages = [
  // Replace these with real product/image URLs
  "https://asimjofa.com/cdn/shop/files/En_Vogue_1920x700_copy.jpg?v=1758023816&width=2000",
  "https://asimjofa.com/cdn/shop/files/Izel_1920x700_copy.jpg?v=1758024376&width=2000",
  "https://asimjofa.com/cdn/shop/files/shop_now_banner_2.jpg?v=1760433820",
];

export default function AsimJofa() {
  // Popup modal state (opens on page load)
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Search toggle
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef(null);

  // Carousel state
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    // show modal once on mount
    setIsModalOpen(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((p) => (p + 1) % carouselImages.length);
    }, 3500); // change slide every 3.5s
    return () => clearInterval(interval);
  }, []);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    product: "",
    message: "",
  });

  // Handlers
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `🛍 Thank you, ${formData.name || "customer"}! Your order for "${
        formData.product || "item"
      }" is pending approval. We’ll contact you soon.`
    );
    setFormData({ name: "", email: "", product: "", message: "" });
  };

  // Keyboard: close modal on ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Focus search input when shown
  useEffect(() => {
    if (showSearch) searchRef.current?.focus();
  }, [showSearch]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      {/* Modal Popup (auto-open on load) */}
      {isModalOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4"
            aria-hidden={!isModalOpen}
          >
            <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-xl">
              <button
                aria-label="Close"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-100"
              >
                <FaTimes />
              </button>

              <div className="text-center space-y-3">
                <img
                  src="https://asimjofa.com/cdn/shop/files/Asim_Jofa_8c4bc4c9-86dd-4be4-b0c0-cb93ba1352c4.png?v=1675238363&width=200"
                  alt="Asim Jofa"
                  className="mx-auto w-28"
                />
                <h3 className="text-2xl font-semibold">
                  Flat 30% Off — New Arrivals!
                </h3>
                <p className="text-sm text-gray-600">
                  Get early access to launches and exclusive updates. Subscribe
                  to receive offers and new collection alerts.
                </p>

                <div className="flex gap-2 items-center justify-center pt-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="border rounded-lg px-3 py-2 focus:outline-none w-full max-w-xs"
                  />
                  <button className="bg-black text-white px-3 py-2 rounded-lg">
                    Subscribe
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  No spam — unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <img
              src="https://asimjofa.com/cdn/shop/files/Asim_Jofa_8c4bc4c9-86dd-4be4-b0c0-cb93ba1352c4.png?v=1675238363&width=200https://asimjofa.com/cdn/shop/files/"
              alt="Asim Jofa Logo"
              className="w-12 h-12 object-contain"
            />
            <div>
              <div className="text-lg font-bold tracking-widest">ASIM JOFA</div>
              <div className="text-xs text-gray-500">
                Luxury | Fabrics | Ready to Wear
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setShowSearch((s) => !s)}
                className="p-2 rounded-md hover:bg-gray-100"
                aria-label="Search"
              >
                <FaSearch />
              </button>
              {showSearch && (
                <div className="absolute right-0 mt-2 w-64 bg-white border rounded-lg shadow-sm p-2">
                  <input
                    ref={searchRef}
                    type="text"
                    placeholder="Search products..."
                    className="w-full outline-none px-2 py-2 text-sm"
                  />
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="text-sm hover:underline hidden sm:inline"
            >
              Contact
            </a>

            <button
              className="p-2 rounded-md hover:bg-gray-100"
              aria-label="Shopping bag"
            >
              <FaShoppingBag />
            </button>
          </div>
        </div>

        {/* Secondary nav */}
        <nav className="bg-gray-50 border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-4 text-sm">
            <a className="hover:underline" href="#sales">
              Sales
            </a>
            <a className="hover:underline" href="#new">
              New Arrivals
            </a>
            <a className="hover:underline" href="#unstitched">
              Unstitched
            </a>
            <a className="hover:underline" href="#ready">
              Ready to Wear
            </a>
            <a className="hover:underline" href="#bottoms">
              Bottoms
            </a>
            <a className="hover:underline" href="#luxury">
              Luxury
            </a>
            <a className="hover:underline" href="#accessories">
              Accessories
            </a>
            <a className="hover:underline" href="#brides">
              Bridal
            </a>
          </div>
        </nav>
      </header>

      {/* Carousel */}
      <main className="flex-1">
        <section className="relative w-full h-64 sm:h-[420px]">
          {carouselImages.map((src, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === current ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <img
                src={src}
                alt={`slide-${i}`}
                className="w-full h-full object-cover"
              />
              {/* optional overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          ))}

          {/* arrows */}
          <button
            onClick={() =>
              setCurrent(
                (c) => (c - 1 + carouselImages.length) % carouselImages.length
              )
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
            aria-label="Previous"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => setCurrent((c) => (c + 1) % carouselImages.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
            aria-label="Next"
          >
            <FaChevronRight />
          </button>

          {/* indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {carouselImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full ${
                  i === current ? "bg-white" : "bg-white/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Hero / Intro */}
        <section className="max-w-6xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-semibold mb-3">
            Discover the World of Asim Jofa
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Experience luxury, elegance, and timeless fashion. Explore premium
            fabrics and our latest collections crafted for every occasion.
          </p>
          <div className="flex justify-center gap-3">
            <button className="bg-black text-white px-6 py-2 rounded-lg">
              Shop Now
            </button>
            <a
              href="#contact"
              className="px-6 py-2 rounded-lg border border-gray-300"
            >
              Order Custom
            </a>
          </div>
        </section>

        {/* Contact / Order Form */}
        <section id="contact" className="max-w-3xl mx-auto px-4 py-10">
          <div className="bg-white border rounded-2xl shadow-sm p-6">
            <h2 className="text-2xl font-semibold mb-4 text-center">
              Contact & Order Form
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="border rounded-lg px-3 py-2 focus:outline-none"
                required
              />
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                className="border rounded-lg px-3 py-2 focus:outline-none"
                required
              />
              <input
                name="product"
                value={formData.product}
                onChange={handleChange}
                placeholder="Product (e.g., Lawn dress / Fabric / Ready-to-wear item)"
                className="border rounded-lg px-3 py-2 focus:outline-none"
                required
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Additional notes (size, color, preferred delivery, etc.)"
                className="border rounded-lg px-3 py-2 focus:outline-none"
              />
              <div className="flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="bg-black text-white px-5 py-2 rounded-lg"
                >
                  Submit Order
                </button>
                <div className="text-sm text-gray-500">
                  Status: <span className="font-medium">Pending approval</span>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <img
              src="https://asimjofa.com/cdn/shop/files/Asim_Jofa_8c4bc4c9-86dd-4be4-b0c0-cb93ba1352c4.png?v=1675238363&width=200"
              alt="logo"
              className="w-24"
            />
            <p className="text-sm text-gray-400 mt-2">
              Luxury fabrics & couture since [year]
            </p>
          </div>

          <div>
            <h4 className="font-semibold">Customer Care</h4>
            <ul className="text-sm text-gray-400 mt-2 space-y-1">
              <li>Contact: +92 300 0000000</li>
              <li>Email: info@example.com</li>
              <li>Shipping & Returns</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Follow us</h4>
            <div className="flex gap-3 mt-2">
              <a
                className="w-9 h-9 bg-white/10 flex items-center justify-center rounded"
                href="#instagram"
              >
                IG
              </a>
              <a
                className="w-9 h-9 bg-white/10 flex items-center justify-center rounded"
                href="#facebook"
              >
                FB
              </a>
              <a
                className="w-9 h-9 bg-white/10 flex items-center justify-center rounded"
                href="#twitter"
              >
                TW
              </a>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              © {new Date().getFullYear()} Asim Jofa
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
