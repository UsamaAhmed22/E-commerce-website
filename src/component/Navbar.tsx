import { Link } from "react-router-dom";
import { removeFromCart } from "../features/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import toast from "react-hot-toast";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";
import type { RootState } from "../store";

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

const Navbar = () => {
  const { cartItems } = useSelector((state: RootState) => state.cart);
  const { favItems } = useSelector((state: RootState) => state.favourite);
  const dispatch = useDispatch();
  const [showCart, setShowCart] = useState<boolean>(false);

  const total = cartItems.reduce((sum: number, item: CartItem) => 
  sum + (item.price * item.quantity), 0);
  
  return (
    <nav  className="navbar">

      <Link to="/" className="navbar-logo">
        🛍️ E-Shop
      </Link>
          <div className="navbar-icons">
            <ul className="navbar-links">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/product" className="nav-link">Products</Link></li>
            </ul>
          <Link to="/favourites" className="navbar-icon">
          ❤️
            {favItems.length > 0 &&
              <span className="navbar-badge">{favItems.length}</span>
                }
              </Link>
          <div className="mini-cart-wrapper"
          onMouseEnter={() => setShowCart(true)}
          onMouseLeave={() => setShowCart(false)}
        >
          <div className="cart-icon-wrapper">
          <span>🛒</span>
          {cartItems.length > 0 && <span className="navbar-badge">
            {cartItems.length}</span>
            }
            </div>
            {showCart && ( 
              <div className="mini-cart">
                <h4>Your Cart</h4>
                  {cartItems.length === 0 ? (
                    <p className="mini-cart-empty">Cart is empty!</p>
                  ) : ( 
                    <>
                    {cartItems.map((item: CartItem) => (
                      <div key={`${item.id}-${item.size}`} className="mini-cart-item">
                        <img src={item.image} alt={item.title} width="45" />
                        <div className="mini-cart-info">
                          <p>{item.title.substring(0, 20)}...</p>
                          <p className="mini-cart-price">
                          ${item.price} x {item.quantity}</p>
                        </div>
                        <button className="mini-cart-remove"
                         onClick={() => {
                          dispatch(removeFromCart({id: item.id, size:item.size}))
                          toast.error("Removed from Cart! 🛒")}}>
                          x
                        </button>
                      </div>
                  ))}
                  <div className="mini-cart-total">
                    <strong>Total: ${total.toFixed(2)}</strong>
                  </div>
                  <Link to="/cart" className="view-cart-btn">
                  View Cart
                  </Link>
                  </>
                  )}
                </div>
              )}
            </div>
            <ThemeToggle />
            <UserMenu />
            
          </div>
    </nav>
  );
};
export default Navbar;