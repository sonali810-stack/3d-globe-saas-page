import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../styles/navbar.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <span className="logo-mark">N</span>
          <span className="logo-text">NexusFlow Global</span>
        </Link>

        <nav className={`nav-links ${open ? 'nav-links-open' : ''}`}>
          <NavLink onClick={closeMenu} to="/" end>
            Home
          </NavLink>
          <NavLink onClick={closeMenu} to="/features">
            Features
          </NavLink>
          <NavLink onClick={closeMenu} to="/pricing">
            Pricing
          </NavLink>
          <NavLink onClick={closeMenu} to="/about">
            About
          </NavLink>
          <NavLink onClick={closeMenu} to="/contact">
            Contact
          </NavLink>
        </nav>

        <div className="nav-cta">
          <Link to="/contact" className="nav-btn nav-btn-outline">
            Log in
          </Link>
          <Link to="/pricing" className="nav-btn nav-btn-primary">
            Get Started
          </Link>
        </div>

        <button
          className="nav-burger"
          aria-label="Toggle navigation"
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

export default Navbar;


