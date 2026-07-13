import { Link } from "react-router-dom";
const Banner = () => {
    return (
        <section className="hero">
        <div className="hero-content">
          <span className="tag">🔥 New Collection 2026</span>

          <h1>
            Shop Smart,
            <br />
            Live Better
          </h1>

          <p>
            Discover premium products with secure payments,
            fast delivery, and a seamless shopping experience.
          </p>

          <Link to="/product">
            <button className="shop-btn">
              Explore Products
            </button>
          </Link>
        </div>
      </section>
    )
}
export default Banner;