// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Deepfake Detector</div>
      <ul className="nav-links">
        <li><Link to="/">Upload</Link></li>
        <li><Link to="/result">Result</Link></li>
        <li><Link to="/analysis">Analysis</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
