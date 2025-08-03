import {Component} from 'react';
import { Link } from 'react-router-dom';
import './index.css';

class DoctorCard extends Component {
  render() {
    const { doctor } = this.props;
    return (
        <div className="card">
          <img src={doctor.image} alt={doctor.name} className="card-image" />
          <h2 className="card-title">{doctor.name}</h2>
          <p className="card-specialization">{doctor.specialization}</p>
          <p className="card-availability">{doctor.availability}</p>
          <Link to={`/doctor/${doctor.id}`} className="card-link">View Profile</Link>
        </div>
    );
  }
}

export default DoctorCard;