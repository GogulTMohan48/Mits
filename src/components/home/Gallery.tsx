import React, { useState } from 'react';
// Make sure to add these images to your assets folder
import './Gallery.css';
import gallery1 from '../../assets/images/gallery1.jpg';
import gallery2 from '../../assets/images/gallery2.jpg';
import gallery3 from '../../assets/images/gallery3.jpg';
import gallery4 from '../../assets/images/gallery4.jpg';
import gallery5 from '../../assets/images/gallery5.jpg';

const images = [
  { src: gallery1, alt: 'Resort Pool View', className: 'col-span-2 row-span-2' },
  { src: gallery2, alt: 'Cozy Room Interior' },
  { src: gallery3, alt: 'Mountain Landscape' },
  { src: gallery4, alt: 'Fine Dining Restaurant', className: 'col-span-2' },
  { src: gallery5, alt: 'Spa and Wellness Center' },
];

const Gallery: React.FC = () => {
  return (
    <section className="gallery-section">
      <div className="container">
        <h2 className="gallery-title">Resort Gallery</h2>
        <div className="gallery-grid">
          {images.map((image, index) => (
            <div key={index} className={`gallery-item ${image.className || ''}`}>
              <img
                src={image.src}
                alt={image.alt}
                className="gallery-image"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
