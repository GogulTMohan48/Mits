import React, { useState, useEffect } from 'react';
import './Header.css'; 
import { Link } from 'react-router-dom';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <h1 className="header-title">Heavenly Peak</h1>
      <nav className="header-nav">
        <Link to="/">Home</Link>
        <Link to="/admin/bookings">Admin</Link>
      </nav>
    </header>
  );
}

export default Header;