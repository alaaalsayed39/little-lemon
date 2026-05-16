import { Link } from 'react-router-dom';

function Hero() {
  return (
    <main className="hero">
      <section>
        <h1>Little Lemon</h1>

        <p>Reserve your table now.</p>

        <Link to="/booking">
          <button>Book Now</button>
        </Link>
      </section>
    </main>
  );
}

export default Hero;