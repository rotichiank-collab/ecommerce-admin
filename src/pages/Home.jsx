import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero-section">
        <h1 className="hero-title">Coffee R Us</h1>
        <p className="hero-subtitle">The go to store for your coffee needs</p>
        <Link to="/shop" className="hero-button">
          Start Shopping
        </Link>
      </div>

      <div className="locations-section">
        <h2>Our Locations</h2>
        <div className="locations-list">
          <div className="location-item">
            <input type="checkbox" id="loc1" />
            <label htmlFor="loc1">Location 1</label>
          </div>
          <div className="location-item">
            <input type="checkbox" id="loc2" />
            <label htmlFor="loc2">Location 2</label>
          </div>
          <div className="location-item">
            <input type="checkbox" id="loc3" />
            <label htmlFor="loc3">Location 3</label>
          </div>
          <div className="location-item">
            <input type="checkbox" id="loc4" />
            <label htmlFor="loc4">Location 4</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
