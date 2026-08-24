import {
  ArrowUpRight,
  CalendarDays,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import "./Navbar.css";

const navLinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About",
    path: "/about",
  },
  {
    label: "Services",
    path: "/services",
  },
  {
    label: "Doctors",
    path: "/doctors",
  },
  {
    label: "Contact",
    path: "/contact",
  },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      {/* LOGO */}

      <Link
        to="/"
        className="navbar-logo"
        onClick={closeMenu}
      >
        <span className="navbar-logo-mark">
          O
        </span>

        <span className="navbar-logo-text">
          <strong>
            OAK & IVORY
          </strong>

          <small>
            DENTAL STUDIO
          </small>
        </span>
      </Link>


      {/* DESKTOP NAV */}

      <nav className="navbar-links">

        {navLinks.map((link) => {

          const isActive =
            location.pathname === link.path;

          return (
            <Link
              key={link.path}
              to={link.path}
              className={
                isActive
                  ? "navbar-link active"
                  : "navbar-link"
              }
            >
              {link.label}
            </Link>
          );

        })}

      </nav>


      {/* BOOK BUTTON */}

      <Link
        to="/booking"
        className="navbar-book"
      >
        <CalendarDays size={13} />

        <span>
          Book a visit
        </span>

        <ArrowUpRight size={13} />
      </Link>


      {/* MOBILE BUTTON */}

      <button
        type="button"
        className="navbar-menu-button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={
          menuOpen
            ? "Close navigation"
            : "Open navigation"
        }
        aria-expanded={menuOpen}
      >
        {menuOpen ? (
          <X size={19} />
        ) : (
          <Menu size={19} />
        )}
      </button>


      {/* MOBILE MENU */}

      <div
        className={
          menuOpen
            ? "navbar-mobile open"
            : "navbar-mobile"
        }
      >
        <div className="navbar-mobile-inner">

          <span className="navbar-mobile-label">
            Navigation
          </span>


          <nav className="navbar-mobile-links">

            {navLinks.map((link, index) => {

              const isActive =
                location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={
                    isActive
                      ? "mobile-link active"
                      : "mobile-link"
                  }
                >
                  <span className="mobile-link-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>
                    {link.label}
                  </span>

                  <ArrowUpRight size={14} />
                </Link>
              );

            })}

          </nav>


          <Link
            to="/booking"
            className="navbar-mobile-book"
            onClick={closeMenu}
          >
            <CalendarDays size={14} />

            <span>
              Book a visit
            </span>

            <ArrowUpRight size={14} />
          </Link>

        </div>
      </div>

    </header>
  );
};

export default Navbar;