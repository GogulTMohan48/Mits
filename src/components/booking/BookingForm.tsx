import React, { useState } from 'react';
import { createBooking } from '../../services/api';
import './BookingForm.css';
import Button from '../common/Button';

const BookingForm: React.FC<{onSuccess: () => void}> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkInDate: '',
    checkOutDate: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    if (!formData.name || !formData.email || !formData.checkInDate || !formData.checkOutDate) {
      setError('All fields are required.');
      setIsSubmitting(false);
      return;
    }

    try {
      await createBooking(formData);
      alert('Booking successful!');
      onSuccess();
    } catch (err) {
      setError('Failed to create booking. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      {error && <p className="error">{error}</p>}
      <div>
        <label htmlFor="name">Full Name</label>
        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} />
      </div>
      <div className="date-grid">
        <div>
          <label htmlFor="checkInDate">Check-in</label>
          <input type="date" name="checkInDate" id="checkInDate" value={formData.checkInDate} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="checkOutDate">Check-out</label>
          <input type="date" name="checkOutDate" id="checkOutDate" value={formData.checkOutDate} onChange={handleChange} />
        </div>
      </div>
      <Button type="submit" disabled={isSubmitting} className="submit-btn">
        {isSubmitting ? 'Submitting...' : 'Confirm Booking'}
      </Button>
    </form>
  );
};

export default BookingForm;
