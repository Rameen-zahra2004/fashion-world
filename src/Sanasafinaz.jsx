import React, { useState } from "react";
import {
  FaSearch,
  FaHeart,
  FaPhoneAlt,
  FaShoppingBag,
  FaWhatsapp,
  FaInstagram,
  FaTimes,
} from "react-icons/fa";

export default function Sana() {
  // UI state
  const [activeMenu, setActiveMenu] = useState(null); // hover dropdown
  const [mobileOpen, setMobileOpen] = useState(false); // mobile nav
  const [cartOpen, setCartOpen] = useState(false); // cart modal
  const [cart, setCart] = useState([]); // items in bag
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // sample nav items
  const navItems = [
    "Sales",
    "New Arrivals",
    "SS West",
    "Unstitched to Fabric",
    "Ready to Wear",
    "Bottoms",
    "Luxury Pret",
    "Kids",
    "Accessories",
    "Contour",
    "Bridal Form",
  ];

  // sample products (could be fetched from API)
  const sampleProducts = [
    {
      id: 1,
      title: "Embroidered Shirt",
      price: 89,
      img: "https://sanasafinaz.com/cdn/shop/collections/NA_RTW_210x.webp.jpg?v=1750318060",
    },
    {
      id: 2,
      title: "Silk Trouser",
      price: 59,
      img: "https://sanasafinaz.com/cdn/shop/collections/NA_Accessories_001c0f6e-9d47-4d66-83ee-62925164d8ad_210x.webp.jpg?v=1752215237",
    },
    {
      id: 3,
      title: "Luxury Shawl",
      price: 129,
      img: "https://sanasafinaz.com/cdn/shop/collections/NA_Accessories_001c0f6e-9d47-4d66-83ee-62925164d8ad_210x.webp.jpg?v=1752215237",
    },
    {
      id: 4,
      title: "Printed Lawn",
      price: 45,
      img: "https://sanasafinaz.com/cdn/shop/files/SS25SGE417P3_8_1.jpg?v=1759748266",
    },
    {
      id: 5,
      title: "Bridal Dress",
      price: 549,
      img: "https://sanasafinaz.com/cdn/shop/files/B-431_3_-min_dcff8693-12bc-491e-9b40-60869b935537.jpg?v=1755861062",
    },
    {
      id: 6,
      title: "Kids Set",
      price: 39,
      img: "https://sanasafinaz.com/cdn/shop/files/ss25gbsp158_1_53549078-75d4-4189-b685-9b01492959ae.jpg?v=1756730870",
    },
    {
      id: 7,
      title: "Accessories Set",
      price: 25,
      img: "https://sanasafinaz.com/cdn/shop/collections/Shoes_323761d6-6963-41f4-be91-c263eda5f4cb_210x.webp.jpg?v=1756818250",
    },
    {
      id: 8,
      title: "Contoured Gown",
      price: 299,
      img: "https://sanasafinaz.com/cdn/shop/collections/Shoes_323761d6-6963-41f4-be91-c263eda5f4cb_210x.webp.jpg?v=1756818250",
    },
  ];

  // Add product to cart
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // Remove item from cart by index
  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // Contact form handlers
  const handleFormChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // In real app: send to API. Here we simulate.
    alert(`Thanks ${form.name || "there"} — we received your message! `);
    setForm({ name: "", email: "", message: "" });
  };

  // Utility: menu content example (mega menu)
  const menuContent = (menu) => {
    // Provide different content for Sales vs New Arrivals vs Unstitched
    if (menu === "Sales") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-2">
            <img
              className="w-full rounded-md object-cover h-28"
              src="https://sanasafinaz.com/cdn/shop/files/SALE.webp?v=33464827476554434"
              alt="sale"
            />
            <p className="text-sm mt-2 font-medium">
              Flat 50% Off — Special Prices
            </p>
            <p className="text-xs text-gray-500">Selected pieces only</p>
          </div>
          <div className="p-2">
            <img
              className="w-full rounded-md object-cover h-28"
              src="https://sanasafinaz.com/cdn/shop/files/NEW_ARRIVALS.webp?v=9429873189642012202"
              alt="special"
            />
            <p className="text-sm mt-2 font-medium">Clearance Picks</p>
            <p className="text-xs text-gray-500">Limited stock</p>
          </div>
        </div>
      );
    }
    if (menu === "New Arrivals") {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-2">
            <img
              className="w-full rounded-md object-cover h-28"
              src="https://sanasafinaz.com/cdn/shop/files/UNSTITCHED_FABRIC.webp?v=4135458504138159683"
              alt="new"
            />
            <p className="text-sm mt-2 font-medium">SS '25 Latest</p>
            <p className="text-xs text-gray-500">Just in — trending pieces</p>
          </div>
          <div className="p-2">
            <img
              className="w-full rounded-md object-cover h-28"
              src="https://sanasafinaz.com/cdn/shop/files/UNSTITCHED_FABRIC.webp?v=4135458504138159683"
              alt="runway"
            />
            <p className="text-sm mt-2 font-medium">Designer Picks</p>
            <p className="text-xs text-gray-500">Exclusive arrivals</p>
          </div>
        </div>
      );
    }
    // default small preview
    return (
      <div className="p-2">
        <img
          className="w-full rounded-md object-cover h-36"
          src="https://sanasafinaz.com/cdn/shop/collections/NA_Accessories_001c0f6e-9d47-4d66-83ee-62925164d8ad_210x.webp.jpg?v=1752215237"
          alt={menu}
        />
        <p className="text-sm mt-2 font-medium">{menu} — Explore</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img
                src="https://sanasafinaz.com/cdn/shop/files/Logo_600x.webp?v=1748932269"
                alt="Sana Safinaz logo"
                className="w-12 h-12 object-contain rounded"
              />
              <div className="leading-tight">
                <div className="text-xl font-bold tracking-wide">
                  Sana <span className="text-pink-500">Safinaz</span>
                </div>
                <div className="text-xs text-gray-500">Fashion World</div>
              </div>
            </div>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <div
                  key={item}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(item)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <button className="text-sm font-medium hover:text-pink-500 transition">
                    {item}
                  </button>

                  {/* Dropdown / Mega menu */}
                  {activeMenu === item && (
                    <div className="absolute left-0 top-9 w-80 bg-white rounded-md shadow-lg border p-4 transform transition duration-200">
                      <h4 className="font-semibold mb-2">{item}</h4>
                      {menuContent(item)}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Icons + Mobile toggle */}
            <div className="flex items-center gap-4">
              <button className="p-2 rounded hover:bg-gray-100">
                <FaSearch />
              </button>
              <a
                href="tel:+123456789"
                className="p-2 rounded hover:bg-gray-100"
              >
                <FaPhoneAlt />
              </a>
              <button className="p-2 rounded hover:bg-gray-100">
                <FaHeart />
              </button>
              <a
                href="https://wa.me/123456789"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded hover:bg-gray-100"
                title="Chat on WhatsApp"
              >
                <FaWhatsapp className="text-green-500" />
              </a>

              {/* Cart button opens modal */}
              <button
                onClick={() => setCartOpen(true)}
                className="p-2 rounded hover:bg-gray-100 relative"
                aria-label="Open cart"
              >
                <FaShoppingBag />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full px-1">
                    {cart.length}
                  </span>
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen((s) => !s)}
                className="lg:hidden p-2 rounded hover:bg-gray-100"
                aria-label="Toggle mobile menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={
                      mobileOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile nav */}
          {mobileOpen && (
            <div className="lg:hidden py-2 border-t">
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <li key={item} className="px-2 py-2 hover:bg-gray-50 rounded">
                    <button className="w-full text-left">{item}</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1">
        {/* Category rounded cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Collections
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {[
              "Ready to Wear",
              "SS West",
              "Strandstitch",
              "Fabric",
              "Accessories",
              "Luxury Pret",
            ].map((cat) => (
              <div key={cat} className="flex flex-col items-center">
                <img
                  src={`https://sanasafinaz.com/cdn/shop/collections/luxury-pret_210x.png.jpg?v=1752215368,${encodeURIComponent(
                    cat
                  )}`}
                  alt={cat}
                  className="w-28 h-28 rounded-full object-cover shadow-md hover:scale-105 transition"
                />
                <div className="mt-3 text-sm font-medium">{cat}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Product grid */}
        <section className="bg-gray-50 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Featured Collection</h3>
              <p className="text-sm text-gray-500">Handpicked pieces for you</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {sampleProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-lg overflow-hidden shadow"
                >
                  <div className="w-full h-56 bg-gray-100">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-medium">{p.title}</h4>
                    <div className="flex items-center justify-between mt-2">
                      <div className="text-sm text-gray-600">
                        ${p.price.toFixed(2)}
                      </div>
                      <button
                        onClick={() => addToCart(p)}
                        className="bg-pink-500 text-white px-3 py-1 rounded text-sm hover:bg-pink-600"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact + Instagram + Form */}
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-semibold text-center mb-4">
              Contact Us
            </h3>
            <p className="text-center text-gray-600 mb-6">
              Follow us on Instagram or send us a message — we'd love to hear
              from you.
            </p>

            <div className="flex flex-col md:flex-row gap-6">
              {/* Instagram / Contact info */}
              <div className="md:w-1/2 bg-white shadow rounded-lg p-6 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <FaInstagram className="text-2xl text-pink-500" />
                  <div>
                    <p className="font-medium">Instagram</p>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-gray-500 hover:underline"
                    >
                      @sanasafinaz_official
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FaPhoneAlt />
                  <div>
                    <p className="font-medium">Contact</p>
                    <a
                      href="tel:+123456789"
                      className="text-sm text-gray-500 hover:underline"
                    >
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div>
                  <p className="font-medium mb-2">Payment Methods (preview)</p>
                  <div className="flex items-center gap-3">
                    <div className="px-3 py-2 bg-gray-100 rounded">Visa</div>
                    <div className="px-3 py-2 bg-gray-100 rounded">
                      Mastercard
                    </div>
                    <div className="px-3 py-2 bg-gray-100 rounded">PayPal</div>
                    <div className="px-3 py-2 bg-gray-100 rounded">
                      Cash on Delivery
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact form */}
              <form
                onSubmit={handleFormSubmit}
                className="md:w-1/2 bg-white shadow rounded-lg p-6 flex flex-col gap-3"
              >
                <input
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  required
                  placeholder="Your name"
                  className="border rounded px-3 py-2"
                />
                <input
                  name="email"
                  value={form.email}
                  onChange={handleFormChange}
                  required
                  type="email"
                  placeholder="Your email"
                  className="border rounded px-3 py-2"
                />
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleFormChange}
                  required
                  placeholder="Your message"
                  className="border rounded px-3 py-2 h-28 resize-none"
                />
                <button className="bg-pink-500 text-white py-2 rounded hover:bg-pink-600">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-black text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-lg font-semibold">
              Sana <span className="text-pink-400">Safinaz</span>
            </div>
            <div className="text-sm text-gray-300">
              © {new Date().getFullYear()} Fashion World
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-80"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/123456789"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-80"
            >
              <FaWhatsapp />
            </a>
            <div className="text-sm text-gray-300">
              Made with ❤ by Rameen Zahra
            </div>
          </div>
        </div>
      </footer>

      {/* CART MODAL */}
      {cartOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white w-full max-w-2xl rounded-lg shadow-lg overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h4 className="font-semibold">
                Your Shopping Bag ({cart.length})
              </h4>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 rounded hover:bg-gray-100"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-4 max-h-[60vh] overflow-auto">
              {cart.length === 0 ? (
                <p className="text-center text-gray-500">Your bag is empty.</p>
              ) : (
                <div className="space-y-3">
                  {cart.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-4 border rounded p-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div>
                          <div className="font-medium">{item.title}</div>
                          <div className="text-sm text-gray-500">
                            ${item.price.toFixed(2)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => removeFromCart(idx)}
                          className="text-sm text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 border-t">
              <div className="flex items-center justify-between mb-3">
                <div className="font-medium">Total</div>
                <div className="text-lg font-semibold">${total.toFixed(2)}</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    // simulate payment flow
                    alert("Proceeding to payment... (simulate)");
                    setCart([]);
                    setCartOpen(false);
                  }}
                  className="bg-pink-500 text-white py-2 px-4 rounded hover:bg-pink-600 flex-1"
                >
                  Checkout (Pay)
                </button>

                <button
                  onClick={() => {
                    // simulate save for later / mini wishlist
                    alert("Saved for later (simulate).");
                    setCartOpen(false);
                  }}
                  className="border py-2 px-4 rounded flex-1"
                >
                  Save for Later
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
