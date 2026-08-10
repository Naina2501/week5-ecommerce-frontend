import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
} from "lucide-react";

function Home() {
  return (
    <main>

      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-badge">
            ✨ NEW SEASON COLLECTION
          </span>

          <h1>
            Shop smarter.
            <br />

            <span>Live better.</span>
          </h1>

          <p>
            Discover premium products, unbeatable
            prices, and everything you need in one place.
          </p>

          <div className="hero-buttons">

            <Link
              to="/products"
              className="primary-button"
            >
              Shop Now
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/products"
              className="secondary-button"
            >
              Explore Collection
            </Link>

          </div>

        </div>

        <div className="hero-visual">

          <div className="hero-circle"></div>

          <ShoppingBag
            size={180}
            strokeWidth={1}
          />

          <div className="floating-card card-one">
            🚚 Free Shipping
          </div>

          <div className="floating-card card-two">
            ⭐ Top Rated
          </div>

        </div>

      </section>

      <section className="benefits-section">

        <div className="benefit">

          <Truck size={28} />

          <div>
            <h3>Free Shipping</h3>
            <p>On orders over $50</p>
          </div>

        </div>

        <div className="benefit">

          <ShieldCheck size={28} />

          <div>
            <h3>Secure Payment</h3>
            <p>100% secure checkout</p>
          </div>

        </div>

        <div className="benefit">

          <ShoppingBag size={28} />

          <div>
            <h3>Quality Products</h3>
            <p>Carefully selected</p>
          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;