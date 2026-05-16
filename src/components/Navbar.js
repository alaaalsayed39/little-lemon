import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header>
      <nav className="navbar">
        <h2>Little Lemon</h2>

        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/booking">Reservations</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;