import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa6';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>123 Kochi, Paradise Valley, PV 45678</p>
          <p>Email: contact@heavenlypeak.com</p>
          <p>Phone: (123) 456-7890</p>
        </div>
        <div className="footer-social">
          {/* <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook size={24} /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram size={24} /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter size={24} /></a> */}
        </div>
        <p className="footer-copyright">&copy; {new Date().getFullYear()} Heavenly Peak. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
