import React, { useState } from "react";
import { ShoppingCart, Heart, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sapphire() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Velvet Dress",
      price: 3500,
      image:
        "https://motifz.com.pk/cdn/shop/files/MWU05110.jpg?v=1757302801&width=720",
    },
    {
      id: 2,
      name: "Silk Shirt",
      price: 2800,
      image:
        "https://maryumnmaria.com/cdn/shop/files/MSS5831_1.jpg?v=1758003153&width=500",
    },
    {
      id: 3,
      name: "Khaddar Suit",
      price: 3200,
      image:
        "https://motifz.com.pk/cdn/shop/files/MWU05107.jpg?v=1757302810&width=720",
    },
  ];

  // Cart Functions
  const addToCart = (product) => setCart((prev) => [...prev, product]);
  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.id !== id));
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);
  const goBack = () => navigate("/brand");

  return (
    <div className="font-sans text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-800 to-purple-500 text-white text-sm py-2 flex justify-between px-6">
        <p>Enjoy Free Delivery Anywhere in Pakistan</p>
        <p>Contact: +92 300 1234567 | Order Now</p>
      </header>

      {/* Go Back Button */}
      <div className="flex justify-start px-6 mt-4">
        <button
          onClick={goBack}
          className="bg-purple-700 text-white px-4 py-2 rounded-full hover:bg-purple-800 transition"
        >
          ← Go Back to Brand Page
        </button>
      </div>

      {/* Navbar */}
      <nav className="flex flex-col items-center shadow-md sticky top-0 bg-white z-50">
        <ul className="flex space-x-6 py-2 text-sm text-purple-800 font-semibold">
          <li>New Arrivals</li>
          <li>Winter Collections</li>
          <li>Silk Collections</li>
          <li>Velvet Collections</li>
          <li>Krandi Collections</li>
        </ul>

        <div className="flex items-center justify-between w-full px-6 py-3 border-t border-b">
          <h1 className="text-3xl font-bold text-purple-700">
            SAPPHIRE STUDIO
          </h1>
          <div className="flex items-center space-x-4">
            <Search className="w-5 h-5 cursor-pointer" />
            <Heart className="w-5 h-5 cursor-pointer" />
            <div className="relative cursor-pointer">
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-700 text-white text-xs rounded-full px-1">
                  {cart.length}
                </span>
              )}
            </div>
          </div>
        </div>

        <ul className="flex space-x-6 py-2 text-sm text-purple-800 font-semibold">
          <li>Khaddar Collections</li>
          <li>Summer Collections</li>
          <li>Printed Lawn</li>
        </ul>
      </nav>

      {/* Product Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-lg transition"
          >
            {/* New Arrival Badge */}
            <span className="absolute top-3 left-3 bg-purple-700 text-white text-xs px-2 py-1 rounded">
              New Arrival
            </span>

            {/* Single Image */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center space-y-2">
              <button
                onClick={() => addToCart(product)}
                className="bg-white text-purple-700 px-4 py-2 rounded-full text-sm font-semibold hover:bg-purple-700 hover:text-white transition"
              >
                Add to Cart
              </button>
            </div>

            {/* Product Info */}
            <div className="p-4 text-center">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-purple-700 font-medium">Rs. {product.price}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Cart Popup */}
      {cart.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-white shadow-2xl p-4 rounded-2xl border w-80">
          <h2 className="font-bold text-purple-700 text-lg mb-2">Cart Items</h2>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-2"
            >
              <p>{item.name}</p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm font-semibold"
              >
                Remove
              </button>
            </div>
          ))}
          <hr className="my-2" />
          <p className="font-semibold text-purple-700">
            Total: Rs. {totalPrice}
          </p>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-purple-700 text-white text-center py-8 mt-10">
        <h3 className="text-xl font-semibold mb-2">Contact Us</h3>
        <form className="flex flex-col items-center space-y-3 max-w-sm mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-2 rounded text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-2 rounded text-black"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-2 rounded text-black"
          ></textarea>
          <button className="bg-white text-purple-700 font-semibold px-6 py-2 rounded-full hover:bg-purple-800 hover:text-white transition">
            Send Message
          </button>
        </form>
        <p className="text-sm mt-4">
          © 2025 Sapphire Studio. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
