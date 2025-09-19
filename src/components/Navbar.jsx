import React, { useState } from 'react'
import './Navbar.css'
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="public/images/brand_logo.png" alt="" />
      </div>
      <ul className={`nav-links ${isMenuOpen ? 'mobile-menu' : ''}`}>
        <li><a href="#">Menu</a></li>
        <li><a href="#">Location</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
      <button className="btn-1">Login</button>
      <div className="menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        &#8942; 
      </div>
    </nav>
  );
}

export default Navbar