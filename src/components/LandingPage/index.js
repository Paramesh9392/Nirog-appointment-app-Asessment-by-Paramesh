import {Component} from 'react';
import doctors from '../../data/doctors';
import DoctorCard from '../DoctorCard';
import SearchBar from '../SearchBar';
import './index.css';

class LandingPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      query: ''
    };
  }

  handleChange = (e) => {
    this.setState({ query: e.target.value });
  };

  render() {
    const filteredDoctors = doctors.filter(
      (doc) =>
        doc.name.toLowerCase().includes(this.state.query.toLowerCase()) ||
        doc.specialization.toLowerCase().includes(this.state.query.toLowerCase())
    );

    return (
      <div className="landing-page">
        <h1 className='text'>Find a Doctor</h1>
        <SearchBar value={this.state.query} onChange={this.handleChange} />
        <div className="card-grid">
          {filteredDoctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      </div>
    );
  }
}

export default LandingPage;