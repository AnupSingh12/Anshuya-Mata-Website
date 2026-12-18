import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import getLanguageRoute from "./languageRoutes";
import "./Navbar.css";

export default function NavbarHindi() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const navItems = [
    { to: "/IntroductionPageHindi", label: "अनसूया आश्रम परिचय" },
    { to: "/NearBySitesHindi", label: "आश्रम के दर्शनीय स्थल" },
    { to: "/TempleAdministrationHindi", label: "अनसूया आश्रम का प्रबन्धन" },
    { to: "/WorshipAndRitualsHindi", label: "पूजा प्रबंधन" },
    { to: "/FestivalsAndRitualsHindi", label: "तीज त्यौहार" },
    { to: "/AnnualFairHindi", label: "वार्षिक मेला" },
    { to: "/DonationHindi", label: "दान-पुण्य" },
    { to: "/WebsiteDevelopmentHindi", label: "वेबसाइट विकास" },
  ];

  return (
    <>
      <nav className="hindi-nav-root" aria-label="मुख्य नेविगेशन">
        <div className="nh-institution-bar">
          <span>{"\u0936\u094d\u0930\u0940\u0020\u0905\u0928\u0938\u0942\u092f\u093e\u0020\u092e\u093e\u0924\u093e\u0020\u092e\u0902\u0926\u093f\u0930"}</span>
          <Link to={getLanguageRoute(pathname)} className="nh-language-switch" aria-label="Switch language">
            {"\u0939\u093f\u0928\u094d\u0926\u0940"} / English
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
          <span className="nh-mobile-logo-text">मेन्यू</span>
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
