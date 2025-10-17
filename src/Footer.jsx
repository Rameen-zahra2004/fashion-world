export default function Footer() {
  return (
    <footer className="bg-black text-[#FFD700] py-8 mt-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Section */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Fashion World</h2>
          <p className="text-sm text-gray-400">
            Discover your favorite brands, explore trends, and shine with style.
          </p>
        </div>

        {/* Middle Section */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="/home" className="hover:text-[#FFD700]">
                Home
              </a>
            </li>
            <li>
              <a href="/brand" className="hover:text-[#FFD700]">
                Brands
              </a>
            </li>

            <li>
              <a href="/contact" className="hover:text-[#FFD700]">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-gray-300">
            <a href="#" className="hover:text-[#FFD700]">
              Instagram
            </a>
            <a href="#" className="hover:text-[#FFD700]">
              Facebook
            </a>
            <a href="#" className="hover:text-[#FFD700]">
              Twitter
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-gray-400 text-sm mt-8 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Fashion World. All rights reserved.
      </div>
    </footer>
  );
}
