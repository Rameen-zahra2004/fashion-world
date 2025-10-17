import React, { useState } from "react";
import { Heart, Search, ShoppingCart, X } from "lucide-react";

export default function Khaadi() {
  const [showPopup, setShowPopup] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Printed Lawn Suit",
      price: 4500,
      image:
        "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Library-Sites-KhaadiSharedLibrary/default/dwcd5a5795/images/homepage/0.0-1-1-Tailored-desktop-home-bannner-1920x1080.jpg",
    },
    {
      id: 2,
      name: "Embroidered Kurta",
      price: 5200,
      image:
        "https://pk.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Library-Sites-KhaadiSharedLibrary/default/dw4366e2cc/images/homepage/0.0-1-11E10-desktop-home-bannner-1920x1080.jpg",
    },
  ];

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowPopup(false);
    alert("Be the first to know! Get updates on new arrivals.");
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="font-sans">
      {/* Country Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-80 text-center shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              Select Your Country
            </h2>
            <div className="flex flex-col gap-2">
              {[
                "Pakistan",
                "United Kingdom",
                "United States",
                "UAE",
                "Global",
              ].map((country) => (
                <button
                  key={country}
                  onClick={() => handleCountrySelect(country)}
                  className="border border-gray-300 hover:bg-orange-500 hover:text-white rounded-lg py-2 transition"
                >
                  {country}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-96 p-5 relative shadow-lg">
            <button
              onClick={() => setCartOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
            >
              <X />
            </button>
            <h2 className="text-xl font-semibold mb-3 text-gray-700">
              Shopping Cart
            </h2>

            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-6">
                Your cart is empty.
              </p>
            ) : (
              <>
                <ul className="divide-y divide-gray-200 max-h-64 overflow-y-auto">
                  {cart.map((item, index) => (
                    <li key={index} className="flex items-center gap-3 py-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-gray-600">Rs {item.price}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-red-500 text-sm"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 text-right font-semibold text-gray-700">
                  Total: Rs {totalPrice}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Main Page */}
      {!showPopup && (
        <>
          {/* Header */}
          <header className="flex items-center justify-between p-4 bg-white shadow-md sticky top-0 z-40">
            <div className="flex items-center gap-4">
              <img
                src="https://pk.khaadi.com/on/demandware.static/-/Library-Sites-KhaadiSharedLibrary/default/dwb33579b0/images/logo/logo.svg"
                alt="Khaadi Logo"
                className="w-28"
              />
            </div>

            {/* Search Bar */}
            <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 w-1/2">
              <Search className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search clothes, fragrance, fabric..."
                className="bg-transparent outline-none w-full"
              />
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <Heart className="cursor-pointer text-gray-600 hover:text-orange-500" />
              <div
                className="relative cursor-pointer"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart className="text-gray-600 hover:text-orange-500" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section className="grid md:grid-cols-2 grid-cols-1 gap-4 p-6 bg-gray-50">
            {products.map((product) => (
              <div key={product.id} className="relative group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="rounded-xl w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center rounded-xl opacity-0 group-hover:opacity-100 transition">
                  <h2 className="text-white text-xl font-semibold mb-2">
                    {product.name}
                  </h2>
                  <p className="text-orange-300 mb-3">Rs {product.price}</p>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Footer */}
          <footer className="bg-white border-t p-6 text-center text-gray-600">
            <p>© 2025 Khaadi. All Rights Reserved.</p>
            <div className="mt-2 flex justify-center gap-6 text-sm">
              <a href="#" className="hover:text-orange-500">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-orange-500">
                Terms of Service
              </a>
              <a href="#" className="hover:text-orange-500">
                Contact Us
              </a>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
