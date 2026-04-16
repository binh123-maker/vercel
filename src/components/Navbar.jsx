import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass-card">
      <div className="navbar-content">
        <div className="logo">
          <span className="text-accent"></span>
          HBinh.
          <span className="text-accent">Dev</span>
        </div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact" className="btn btn-primary nav-btn">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
