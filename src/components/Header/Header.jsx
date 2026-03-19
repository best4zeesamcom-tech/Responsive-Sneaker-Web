import React, { useState } from 'react';
import { FaCrown, FaHeart, FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header>
      <div className="menu-bar" onClick={toggleMenu}>
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </div>
      <a href="#home" className="logo" onClick={closeMenu}>
        <FaCrown /> nike
      </a>
      <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
        <a href="#home" onClick={closeMenu}>home</a>
        <a href="#products" onClick={closeMenu}>products</a>
        <a href="#featured" onClick={closeMenu}>featured</a>
        <a href="#review" onClick={closeMenu}>review</a>
      </nav>
      <div className="icons">
        <a href="#" className="heart-icon"><FaHeart /></a>
        <a href="#" className="cart-icon"><FaShoppingCart /></a>
        <a href="#" className="user-icon"><FaUser /></a>
      </div>
    </header>
  );
};

export default Header;