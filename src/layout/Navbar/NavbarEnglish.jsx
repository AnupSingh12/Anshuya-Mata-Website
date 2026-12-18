import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import getLanguageRoute from "./languageRoutes";
import "./Navbar.css";

export default function NavbarEnglish() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const navItems = [
    { to: "/IntroductionPageEnglish", label: "Ashram Introduction" },
    { to: "/NearBySitesEnglish", label: "Nearby Sites" },
    { to: "/TempleAdministrationEnglish", label: "Temple Administration" },
    { to: "/WorshipAndRitualsEnglish", label: "Worship & Rituals" },
    { to: "/FestivalsAndRitualsEnglish", label: "Festivals" },
    { to: "/AnnualFairEnglish", label: "Annual Fair" },
    { to: "/DonationEnglish", label: "Donations" },
    { to: "/WebsiteDevelopmentEnglish", label: "Website Development" },
  ];

  return (
    <>
      <nav className="hindi-nav-root" aria-label="Main navigation">
        <div className="nh-institution-bar">
          <span>Shri Ansuya Mata Mandir Trust Committee</span>
          <Link to={getLanguageRoute(pathname)} className="nh-language-switch" aria-label="Switch language">
            हिन्दी / English
          </Link>
        </div>
        <div className="nh-content">
          {/* Logo */}
          <Link to="/" className="nh-logo">
            Home
          </Link>

          {/* Mobile Toggle Button */}
          <button
            className="nh-toggle-btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="site-mobile-menu"
          >
            <span className={open ? "nh-icon-close" : "nh-icon-menu"}>
              {open ? "✕" : "☰"}
            </span>
          </button>

          {/* Desktop Menu */}
          <ul className="nh-links">
            {navItems.map((item, index) => (
              <li key={index}>
                <NavLink to={item.to} className={({ isActive }) => `nh-link${isActive ? " active" : ""}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Overlay (Click outside to close) */}
      <div
        className={`nh-overlay ${open ? "open" : ""}`}
        onClick={() => setOpen(false)}
      ></div>

      {/* Mobile Slide Menu */}
      <div id="site-mobile-menu" className={`nh-mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="nh-mobile-header">
          <span className="nh-mobile-logo-text">Menu</span>
          <button className="nh-close-btn" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>
        <ul className="nh-mobile-list">
          {navItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `nh-mobile-link${isActive ? " active" : ""}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
