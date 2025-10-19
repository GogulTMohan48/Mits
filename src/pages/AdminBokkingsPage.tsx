import React, { useState, useEffect } from 'react';
import { getBookings, Booking } from '../services/api';
import { Link } from 'react-router-dom';
import './AdminBookingsPage.css';

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await getBookings();
        setBookings(response.data);
      } catch (err) {
        setError('Failed to fetch bookings.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) return <div className="admin-bookings-container"><p>Loading bookings...</p></div>;
  if (error) return <div className="admin-bookings-container"><p className="error-message">{error}</p></div>;

  return (
    <div className="admin-bookings-container">
      <div className="admin-bookings-card">
        <div className="admin-header">
          <h1>Resort Bookings</h1>
        </div>
        {bookings.length > 0 ? (
          <table className="bookings-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Booked On</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.name}</td>
                  <td>{booking.email}</td>
                  <td>{new Date(booking.checkInDate).toLocaleDateString()}</td>
                  <td>{new Date(booking.checkOutDate).toLocaleDateString()}</td>
                  <td>{new Date(booking.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="no-bookings-message">
            <h2>No Bookings Found</h2>
            <p>It looks like there are no bookings yet. Why not go back to the homepage?</p>
            <Link to="/" className="home-button">Go to Homepage</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookingsPage;