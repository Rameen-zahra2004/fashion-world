import { NavLink, Outlet } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <nav className="bg-black text-[#FFD700] h-20 flex justify-between items-center px-8 shadow-md">
        {/* Left: Logo */}
        <div className="text-2xl font-bold">
          <div className="hover:text-white transition duration-300 no-underline">
            Fashion World
          </div>
        </div>

        {/* Right: Navigation Links */}
        <ul className="flex gap-8 text-lg font-semibold no-underline list-none">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-white border-b-2 border-[#FFD700]"
                  : "hover:text-white transition duration-300 no-underline"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/brand"
              className={({ isActive }) =>
                isActive
                  ? "text-white border-b-2 border-[#FFD700]"
                  : "hover:text-white transition duration-300 no-underline"
              }
            >
              Brands
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-white border-b-2 border-[#FFD700]"
                  : "hover:text-white transition duration-300 no-underline"
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
}
