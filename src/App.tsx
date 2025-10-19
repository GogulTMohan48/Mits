import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './pages/Homepage';
import AdminBookingsPage from './pages/AdminBokkingsPage';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/bookings" element={<AdminBookingsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;