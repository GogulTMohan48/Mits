import React, { useState } from 'react';
import HeroBanner from '../components/home/HeroBanner';
import Services from '../components/home/Services';
import Gallery from '../components/home/Gallery';
import Footer from '../components/layout/Footer';
import Modal from '../components/common/Modal';
import BookingForm from '../components/booking/BookingForm';

const HomePage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookNowClick = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div>
      <HeroBanner onBookNowClick={handleBookNowClick} />
      <Services />
      <Gallery />
      <Footer />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Make a Reservation">
        <BookingForm onSuccess={handleCloseModal} />
      </Modal>
    </div>
  );
};

export default HomePage;
