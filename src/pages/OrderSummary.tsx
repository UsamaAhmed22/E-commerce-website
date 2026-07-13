import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart } from "../features/cartSlice";
import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchUserCart, fetchProducts } from "../api/products";

const OrderSummary = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const { userId } = useSelector((state) => state.auth)
    const dispatch = useDispatch();
    const saved = useRef(false);

    const { data: allProducts = [] } = useQuery({
      queryKey: ["products"],
      queryFn: fetchProducts,
    })
    const { data: cartData = [] } = useQuery({
      queryKey: ["cart", userId],
      queryFn: () => fetchUserCart(userId),
      enabled: !!userId,
    })
    const apiCartItems = cartData.flatMap((cart) =>
      cart.products.map((cartProduct) => {
        const productDetails = allProducts.find(
          (p) => p.id === cartProduct.productId
        )
        return {
          ...productDetails,
          quantity: cartProduct.quantity,
          cartId: cart.id,
        };
      })
    ).filter((item) => {
      if (!item.id) return false;
      const alreadyInCart = cartItems.some((c) => c.id === item.id)
      return !alreadyInCart
    });
    const allOrderItems = [...cartItems, ...apiCartItems]

    const total = allOrderItems.reduce((sum, item) =>
      sum + (item.price * item.quantity), 0);
    const orderId = "ORD-" + Date.now();

    useEffect(() => {
      if (allOrderItems.length > 0 && !saved.current) {
        const newOrder = {
          id: orderId,
          items: allOrderItems,
          total: total,
          date: new Date().toISOString(),
        };
        const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
        const updatedOrders = [...existingOrders, newOrder];
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
        saved.current = true;
      }
    }, []);

    return (
        <div className="order-summary-page">
            <div className="order-success">
                <h1>Order Placed Successfully!</h1>
                <p>Thank you for your purchase!</p>
                <p className="order-id">Order ID: <strong>{orderId}</strong></p>
            </div>
            <div className="order-items">
                <h3>Your Order</h3>
                {allOrderItems.map((item, index) => (
                <div key={`${item.id}-${index}`} className="order-item">
                <img src={item.image} alt={item.title} width="60" />
                <div className="order-item-info">
                <p>{item.title}</p>
                <p>${item.price} * {item.quantity}</p>
                </div>
                <p className="order-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
                </p>
                </div>
                ))}
                <div className="order-total">
          <strong>Total Paid: ${total.toFixed(2)}</strong>
        </div>
      </div>
        <Link to="/product">
          <button 
            className="continue-btn"
            onClick={() => dispatch(clearCart())}>
            Continue Shopping
          </button>
        </Link>
      </div>
    )
}
export default OrderSummary;