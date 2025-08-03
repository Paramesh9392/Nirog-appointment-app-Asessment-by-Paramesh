import React from 'react';
import { useParams, Link } from 'react-router-dom';
import doctors from '../../data/doctors';
import './index.css';

class DoctorProfileWrapper extends React.Component {
  render() {
    const { id } = this.props;
    const doctor = doctors.find((d) => String(d.id) === String(id));


    if (!doctor) return <p>Doctor not found.</p>;

    return (
      <div className='container'>
        <div className="profile-page">
          <img src={doctor.image} alt={doctor.name} className="profile-img" />
          <h1>{doctor.name}</h1>
          <p>{doctor.specialization}</p>
          <h3>Availability Schedule</h3>
          <ul>
            {Object.entries(doctor.schedule).map(([day, time]) => (
              <li key={day}>{day}: {time}</li>
            ))}
          </ul>
          <Link to={`/book/${doctor.id}`} className="book-link">Book Appointment</Link>
        </div>
      </div>
    );
  }
}

function DoctorProfile() {
  const { id } = useParams();
  return <DoctorProfileWrapper id={id} />;
}

export default DoctorProfile;