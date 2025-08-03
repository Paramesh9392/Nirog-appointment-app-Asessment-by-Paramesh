import {Component} from 'react';
import { useParams } from 'react-router-dom';
import doctors from '../../data/doctors';
import './index.css';

class BookingFormWrapper extends Component {
  constructor(props) {
    super(props);
    this.state = {
      formData: {
        name: '',
        email: '',
        datetime: ''
      },
      submitted: false
    };
  }

  handleChange = (e) => {
    this.setState({
      formData: {
        ...this.state.formData,
        [e.target.name]: e.target.value
      }
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ submitted: true });
  };

  render() {
    const doctor = doctors.find((d) => String(d.id) === String(this.props.id));


    if (!doctor) return <p>Doctor not found.</p>;

    return (
      <div className="form-page">
        <h1 className='text' >Book Appointment with {doctor.name}</h1>
        {this.state.submitted ? (
          <p className="success">Appointment booked successfully!</p>
        ) : (
          <form onSubmit={this.handleSubmit} className="form">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={this.state.formData.name}
              onChange={this.handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={this.state.formData.email}
              onChange={this.handleChange}
              required
            />
            <input
              type="datetime-local"
              name="datetime"
              value={this.state.formData.datetime}
              onChange={this.handleChange}
              required
            />
            <button type="submit" className="submit-button" >Confirm Appointment</button>
          </form>
        )}
      </div>
    );
  }
}

function BookingForm() {
  const { id } = useParams();
  return <BookingFormWrapper id={id} />;
}

export default BookingForm;