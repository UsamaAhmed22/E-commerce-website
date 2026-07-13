import { Link } from "react-router-dom";
import Banner from "../component/Banner";
import FeaturedProducts from "../component/FeaturedProducts";

const Home = () => {
  return (
    <div className="home">
      <Banner />

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>🚚 Free Delivery</h3>
          <p>Fast and reliable shipping on selected orders.</p>
        </div>

        <div className="feature-card">
          <h3>↩️ Easy Returns</h3>
          <p>Hassle-free return policy for customer satisfaction.</p>
        </div>

        <div className="feature-card">
          <h3>🔒 Secure Payment</h3>
          <p>Safe and encrypted payment methods.</p>
        </div>

        <div className="feature-card">
          <h3>⭐ Top Quality</h3>
          <p>Carefully selected products with great value.</p>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats">
        <div className="stat-card">
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="stat-card">
          <h2>500+</h2>
          <p>Products Available</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>

        <div className="stat-card">
          <h2>99%</h2>
          <p>Customer Satisfaction</p>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <h2>Why Choose E-Shop?</h2>

        <p>
          We aim to provide customers with a modern online shopping
          experience by offering quality products, secure transactions,
          and excellent customer service.
        </p>
      </section>

      <FeaturedProducts />

      {/* CTA Section */}
      <section className="promo-section">
        <div className="promo-content">
          <h2>Ready To Start Shopping?</h2>

          <p>
            Explore our collection and discover products that match
            your style and needs.
          </p>

          <Link to="/product">
            <button className="promo-btn">
              Start Shopping
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;