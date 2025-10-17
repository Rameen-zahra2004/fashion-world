
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import Footer from "./Footer";

export default function Brand() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const brands = [
    {
      name: "MariaB",
      img: "maria-b.jpeg",
      type: "Luxury",
      path: "/brand/mariaB",
    },
    {
      name: "Alkaramstudio",
      img: "maria-b.jpeg",
      type: "Casual",
      path: "/brand/alkaramstudio",
    },
    {
      name: "Sanasafinaz",
      img: "sana-safinaz.jpeg",
      type: "Luxury",
      path: "/brand/sanasafinaz",
    },
    {
      name: "Asimjofa",
      img: "asim-jofa.jpeg",
      type: "Luxury",
      path: "/brand/asimjofa",
    },
    {
      name: "Beechtree",
      img: "download-beechtree.jpeg",
      type: "Casual",
      path: "/brand/beechtree",
    },
    {
      name: "Sapphire",
      img: "bonanza-satrangi.jpeg",
      type: "Casual",
      path: "/brand/sapphire",
    },
    {
      name: "Khadii",
      img: "khaadi.jpeg",
      type: "Casual",
      path: "/brand/khaadi",
    },
  ];

  const filteredBrands = brands.filter((b) => {
    const matchesSearch = b.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || b.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-black text-white min-h-screen p-6">
      {/* Home Button */}
      <div className="flex justify-start mb-6">
        <NavLink
          to="/"
          className="px-4 py-2 bg-yellow-400 text-black rounded-md font-semibold hover:bg-yellow-300 transition-colors duration-300"
        >
          Go to Home
        </NavLink>
      </div>

      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-center text-yellow-400 mb-6">
        Discover Top Fashion Brands
      </h1>

      {/* Search and Filter */}
      <div className="flex justify-center mb-6">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 pl-10 rounded-md bg-gray-900 text-yellow-400 placeholder-yellow-600 border border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-yellow-400" />
        </div>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        {["All", "Luxury", "Casual"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-md font-semibold border-2 ${
              filter === type
                ? "bg-yellow-400 text-black border-yellow-400"
                : "bg-black text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-black"
            } transition-colors duration-300`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Brand Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredBrands.length > 0 ? (
          filteredBrands.map((b) => (
            <div
              key={b.name}
              className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-yellow-500 hover:scale-105 transform transition-transform duration-300"
            >
              <img
                src={b.img}
                alt={b.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col gap-2">
                <h2 className="text-xl font-bold text-yellow-400">{b.name}</h2>
                <NavLink
                  to={b.path}
                  className="px-3 py-1 bg-yellow-400 text-black rounded-md text-center font-semibold hover:bg-yellow-300 transition-colors duration-300"
                >
                  Visit Brand
                </NavLink>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-yellow-400 col-span-full">
            No brands found.
          </p>
        )}
      </div>

      <Footer />
    </div>
  );
}
