// components/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <header className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">Sabor auténtico. Corazón mexicano.</h1>
        <p className="hero-sub">
          Tacos hechos a mano, salsas de la casa, y recetas familiares desde 1998.
        </p>
        <div className="hero-ctas">
          <Link className="btn btn-primary" to="/menu">Explore the Menu</Link>
          <Link className="btn btn-secondary" to="/order">Order Now</Link>
        </div>
        <div className="hero-hours">
          Today: 11:00 AM – 10:00 PM · 123 Jackson Ave, NYC
        </div>
      </div>
    </header>
  );
};
export default Home;

