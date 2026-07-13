import { FaInstagram, FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";
const Footer = () => {
    return (
        <div>
            {/* Main footer */}
            <div className="footer-main">
                <div className="about-us">
                    <h3>About Us</h3>
                    <p><Link to="/">Home</Link></p>
                    <p>Contact Us</p>
                </div>
                <div className="help">
                    <h3>Help</h3>
                    <p>FAQS</p>
                    <p>Terms & Conditions</p>
                    <p>Privacy Policy</p>
                    <p>Cancellation Policy</p>
                </div>
                <div className="stay-in-touch">
                    <h3>Stay in Touch</h3>
                    <p><FaInstagram /> Instagram</p>
                    <p><FaFacebook /> Facebook</p>
                </div>
                <div className="newsletter">
                    <h3>Newsletter</h3>
                    <p>Subscribe for latest deals!</p>
                    <div className="newsletter-input">
                        <input type="email" placeholder="Enter your email" />
                        <button>Subscribe</button>
                    </div>
                </div>
                <div className="payment">
                    <h3>We Accept</h3>
                    <p>💳 Visa</p>
                    <p>💳 Mastercard</p>
                    <p>📱 JazzCash</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2025 ShopEasy. All Rights Reserved.</p>
            </div>
        </div>
    )
}
export default Footer;