import {Component} from 'react';
import './index.css';

class SearchBar extends Component {
  render() {
    const { value, onChange } = this.props;
    return (
      <input
        type="text"
        placeholder="Search by name or specialization"
        value={value}
        onChange={onChange}
        className="search-bar"
      />
    );
  }
}

export default SearchBar;