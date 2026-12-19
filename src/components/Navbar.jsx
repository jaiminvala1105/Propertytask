
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `transition-colors ${
      isActive ? "text-white" : "text-gray-300 hover:text-white"
    }`;

  return (
    <nav className="bg-black fixed w-full z-20 top-0 left-0">
      <div className="max-w-screen-xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-white text-3xl font-bold tracking-wide font-lobster"
        >
          Dev.
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-10 text-sm font-semibold tracking-widest">
          <li>
            <NavLink to="/" className={navLinkClass}>
              HOME
            </NavLink>
          </li>

          <li>
            <NavLink to="/" className={navLinkClass}>
              LISTING
            </NavLink>
          </li>

          <li>
            <a
              href="#footer"
              className="text-gray-300 hover:text-white transition-colors"
            >
              ABOUT US
            </a>
          </li>
        </ul>

        {/* Desktop Contact */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="border border-white text-white text-sm px-5 py-2 rounded hover:bg-white hover:text-black transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="md:hidden text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-black px-6 pb-4 flex flex-col gap-4 text-sm font-semibold tracking-widest"
        >
          <NavLink to="/" onClick={closeMenu} className={navLinkClass}>
            HOME
          </NavLink>

          <NavLink to="/" onClick={closeMenu} className={navLinkClass}>
            LISTING
          </NavLink>

          <a
            href="#footer"
            onClick={closeMenu}
            className="text-gray-300 hover:text-white transition-colors"
          >
            ABOUT US
          </a>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="border border-white text-white px-4 py-2 rounded text-center hover:bg-white hover:text-black transition-colors"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
