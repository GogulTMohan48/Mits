import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api', 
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

export interface Booking extends BookingData {
  _id: string;
  createdAt: string;
}

export const createBooking = (data: BookingData) => {
  return apiClient.post('/bookings', data);
};

export const getBookings = () => {
  // Explicitly type the response data
  return apiClient.get<Booking[]>('/bookings');
};
