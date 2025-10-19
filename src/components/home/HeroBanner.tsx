import React, { useState, useEffect } from 'react';
import banner1 from '../../assets/images/gallery1.jpg';
import banner2 from '../../assets/images/gallery2.jpg';
import banner3 from '../../assets/images/gallery3.jpg';
import Button from '../common/Button';
import './HeroBanner.css';

const bannerImages = [banner1, banner2, banner3];

interface HeroBannerProps {
  onBookNowClick: () => void;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ onBookNowClick }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
    }, 5000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-banner">
      {bannerImages.map((image, index) => (
        <div
          key={index}
          className="hero-banner-image"
          style={{
            backgroundImage: `url(${image})`,
            transform: `translateX(${(index - currentImageIndex) * 100}%)`,
          }}
        />
      ))}
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Mantra IT Solutions</h1>
        <p>Premier Digital Marketing Agency</p>
        <Button onClick={onBookNowClick} size="lg">
          Book Now
        </Button>
      </div>
    </div>
  );
};

export default HeroBanner;
