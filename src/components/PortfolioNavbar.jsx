import React from "react";
import "../components/PortfolioNavbar.css";
import portfolioLogo from "../assets/portfolioLogo.png"
import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <nav className="portfolio-navbar">
      <div><img src={portfolioLogo} alt="" /></div>
      <ul className="portfolio-nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
