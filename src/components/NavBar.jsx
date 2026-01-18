// components/NavBar.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./NavBarStyles.css";
import logo from "../assets/logo-with-txt-173x222.png"; // <-- use your actual file name
// NOTE: IMPORT THE IMAGE LATER

export default function NavBar() {
  return (
    <nav className="lc-nav">
      <div className="lc-nav__inner">
        {/* LEFT: logo + script */}
        <Link to="/" className="lc-brand">
           <img className="lc-brand__logo" src={logo} alt="La Cueva Fonda" /> 
        </Link>

        {/* CENTER: links */}
        <div className="lc-links">
          <NavLink to="/" className="lc-link">Home</NavLink>
          <NavLink to="/catering" className="lc-link">Catering</NavLink>
          <NavLink to="/gallery" className="lc-link">Gallery</NavLink>
          <NavLink to="/contact" className="lc-link">Contact Us</NavLink>
        </div>

        {/* RIGHT: order pill + hamburger */}
        <div className="lc-actions">
          <NavLink to="/order" className="lc-order">Order Online</NavLink>
          <button className="lc-burger" aria-label="Open menu">☰</button>
        </div>
      </div>
    </nav>
  );
}
