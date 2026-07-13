import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

const WelcomeModal = () => {
    const [ showModal, setShowModal ] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const hasVisited = localStorage.getItem("hasVisited")
        if (!hasVisited) {
            setShowModal(true);
            localStorage.setItem("hasVisited", "true")
        }
    }, [])
    if (!showModal) return null;

    return (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="welcome-modal" onClick={(e) => e.stopPropagation()}>

                <div className="welcome-modal-image">
                    <div className="welcome-banner-placeholder">
                        <h2>🛍️</h2>
                        <p>Best Deals!</p>
                    </div>
                </div>

                <div className="welcome-modal-content">
                    <button
                    className="modal-close-btn"
                    onClick={() => setShowModal(false)}>
                        X
                    </button>

                    <h2>Welcome to E-Shop!</h2>
                    <p>Discover amazing products at unbeatable prices!</p>

                    <div className="welcome-offer">
                    <h3>Special Offer!</h3>
                    <p>Get <span className="offer-highlight">20% OFF</span> on your first order</p>
                    <p className="offer-code">Use code: <strong>WELCOME20</strong></p>
                    </div>

                    <button className="welcome-shop-btn"
                    onClick={() => {
                        setShowModal(false)
                        navigate("/product")
                    }}>
                    Shop Now
                    </button>
                </div>
            </div>
        </div>
    )
}
export default WelcomeModal;