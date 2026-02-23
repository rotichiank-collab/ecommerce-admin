import { Link } from 'react-router-dom';
import '../styles/Navigation.css';

function Navigation() {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-home">
          Home
        </Link>
        <Link to="/shop" className="nav-shop">
          Shop
        </Link>
        <Link to="/admin" className="nav-admin">
          Admin Portal
        </Link>
      </div>
    </nav>
  );
}

export default Navigation;
