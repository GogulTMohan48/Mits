import React from 'react';
import './Services.css';

const serviceItems = [
  {
    icon: <span className="icon-accommodation" style={{ fontSize: '40px' }}>🛏️</span>,
    title: 'Accommodation',
    description: 'Luxurious rooms and suites with breathtaking views and world-class amenities.',
  },
  {
    icon: <span className="icon-adventure" style={{ fontSize: '40px' }}>🚶</span>,
    title: 'Adventure Activities',
    description: 'Explore nature with guided hikes, mountain biking, and thrilling water sports.',
  },
  {
    icon: <span className="icon-spa" style={{ fontSize: '40px' }}>💆</span>,
    title: 'Wellness & Spa',
    description: 'Rejuvenate your body and soul with our exclusive spa treatments and yoga sessions.',
  },
];

const Services: React.FC = () => {
  return (
    <section className="services-section">
      <div className="container services-container">
        <h2 className="services-title">Our Services</h2>
        <p className="services-subtitle">Experience unparalleled comfort and excitement.</p>
        <div className="services-grid">
          {serviceItems.map((item, index) => (
            <div key={index} className="service-item">
              <div className="icon-container">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
