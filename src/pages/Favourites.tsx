import { useSelector, useDispatch } from "react-redux";
import { removeFromFavourites } from "../features/favouriteSlice";
import { addToCart } from "../features/cartSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import ProductCard from "../component/ProductCard";

const Favourites = () => {
    const { favItems } = useSelector((state) => state.favourite);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    if (favItems.length === 0) return (
        <div className="cart-empty">
            <h2> No Favourites Yet!</h2>
            <p>Add some products to your favourites</p>
        </div>
    );
    return (
        <div className="product-page">
            
            <h2>My Favourites ({favItems.length})</h2>
            <button className="back-btn" onClick={() => navigate(`/product`)}>
             ←
            </button>
            <ul className="product-grid">
                {favItems.map((item) => (
                <ProductCard
                key={item.id}
                product={item}
                />
                ))}
            </ul>
        </div>
    )
}
export default Favourites;