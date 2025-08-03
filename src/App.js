import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import DoctorProfile from './components/DoctorProfile';
import BookingForm from './components/BookingForm';
class App extends React.Component {
  render() {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="/book/:id" element={<BookingForm />} />
        </Routes>
      </Router>
    );
  }
}

export default App;
