import { useState } from "react";

export default function AlkaramStudio() {
  const [activeMenu, setActiveMenu] = useState(null);

  const navItems = [
    {
      name: "New In",
      dropdown: ["Winter Collection", "Festive Edit", "Sale", "Trending Now"],
    },
    {
      name: "Women",
      dropdown: [
        "Unstitched",
        "Ready to Wear",
        "Luxury Pret",
        "Formal Wear",
        "Accessories",
      ],
    },
    {
      name: "Men",
      dropdown: ["Kurta", "Shalwar Kameez", "Waistcoats", "Festive Wear"],
    },
    {
      name: "Kids",
      dropdown: ["Girls", "Boys", "Infants"],
    },
    {
      name: "Home",
      dropdown: ["Bedding", "Curtains", "Cushions", "Table Linen"],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      {/*  Video Section with Navbar Overlay */}
      <div className="relative w-full h-[90vh] overflow-hidden">
        {/* Background video */}
        <video
          src="/video.mp4"
          autoPlay
          loop
          muted
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        {/* Navbar */}
      </div>
      <nav className="absolute top-0 left-0 w-full bg-transparent text-white z-30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <ul className="flex justify-center gap-10 py-5 text-lg font-semibold relative">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="relative cursor-pointer hover:text-gray-300 transition"
                onMouseEnter={() => setActiveMenu(item.name)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>

        {/*  Full-Width Dropdown (below navbar, not tied to li) */}
        {activeMenu && (
          <div
            className="absolute left-0 top-full w-full h-[50vh] bg-white text-black shadow-lg border-t border-gray-300 z-20 animate-fadeIn"
            onMouseEnter={() => setActiveMenu(activeMenu)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <div className="max-w-7xl mx-auto p-10 grid grid-cols-4 gap-10">
              {navItems
                .find((nav) => nav.name === activeMenu)
                ?.dropdown.map((sub, i) => (
                  <div
                    key={i}
                    className="text-lg font-medium hover:text-gray-600 transition"
                  >
                    {sub}
                  </div>
                ))}
            </div>
          </div>
        )}
      </nav>


      {/* 🖼 Product Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10 bg-gray-50">
        <img
          src="https://www.alkaramstudio.com/cdn/shop/files/SL-06-25-Lavender-2_167be9db-9aee-4b8f-a500-ac87c6665ddc.jpg?v=1760165553&width=600"
          alt="Women's Collection"
          className="rounded-xl shadow-md hover:scale-105 transition-transform"
        />
        <img
          src="https://www.alkaramstudio.com/cdn/shop/files/F-TP-04_S_2_06c23f1a-1025-436d-a114-ec45cf890c5e.jpg?v=1758876907&width=600"
          alt="Men's Collection"
          className="rounded-xl shadow-md hover:scale-105 transition-transform"
        />
        <img
          src="https://www.alkaramstudio.com/cdn/shop/files/HCC-19_2_cef408c3-3a62-4bb7-9411-2c925a10c883.jpg?v=1745827847&width=600"
          alt="Home Collection"
          className="rounded-xl shadow-md hover:scale-105 transition-transform"
        />
      </section>

      {/*  Footer */}
      <footer className="bg-black text-white text-center py-6">
        <p className="text-sm">© 2025 Alkaram Studio. All Rights Reserved.</p>
        <div className="flex justify-center gap-6 mt-2 text-gray-400 text-sm">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Contact Us</a>
        </div>
      </footer>
    </div>
  );
}
