// src/services/api.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api', // Use environment variable
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface BookingData {
  name: string;
  email: string;
  checkInDate: string;
  checkOutDate: string;
}

export const createBooking = (data: BookingData) => {
  return apiClient.post('/bookings', data);
};

export const getBookings = () => {
  return apiClient.get('/bookings');
};
