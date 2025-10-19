import React, { useState } from 'react';
import './Gallery.css';
import gallery1 from '../../assets/images/gallery1.jpg';
import gallery2 from '../../assets/images/gallery2.jpg';
import gallery3 from '../../assets/images/gallery3.jpg';
import gallery4 from '../../assets/images/gallery4.jpg';
import gallery5 from '../../assets/images/gallery5.jpg';
import gallery6 from '../../assets/images/gallery6.jpg';

const images = [
  { src: gallery1, alt: 'Resort Pool View' },
  { src: gallery2, alt: 'Cozy Room Interior' },
  { src: gallery3, alt: 'Mountain Landscape' },
  { src: gallery4, alt: 'Fine Dining Restaurant' },
  { src: gallery5, alt: 'Spa and Wellness Center' },
  { src: gallery6, alt: 'Food counter' }
];

const Gallery: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(images.length / itemsPerPage);

  const goToPrevious = () => {
    const newPage = currentPage === 0 ? totalPages - 1 : currentPage - 1;
    setCurrentPage(newPage);
  };

  const goToNext = () => {
    const newPage = currentPage === totalPages - 1 ? 0 : currentPage + 1;
    setCurrentPage(newPage);
  };

  return (
    <section className="gallery-section">
      <div className="container">
        <h2 className="gallery-title">Resort Gallery</h2>
        <div className="gallery-slider">
          <button onClick={goToPrevious} className="gallery-arrow left-arrow">
            &#10094;
          </button>
          <button onClick={goToNext} className="gallery-arrow right-arrow">
            &#10095;
          </button>
          <div className="gallery-image-container" style={{ transform: `translateX(-${currentPage * 100}%)` }}>
            {images.map((image, index) => (
              <img key={index} src={image.src} alt={image.alt} className="gallery-image" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
