import React from 'react';
import './Header.css'; // We created this CSS file in the last step

function Header() {
  return (
    <header className="header">
      <h1 className="header-title">My Application</h1>
      <nav className="header-nav">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;