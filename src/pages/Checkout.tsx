import { useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchUserCart, fetchProducts } from "../api/products";

const Checkout = () => {
    const navigate = useNavigate();
    const { cartItems } = useSelector((state) => state.cart);
    const { userId } = useSelector((state) => state.auth);
    const { data: allProducts = [] } = useQuery({
        queryKey: ["products"],
        queryFn: fetchProducts,
    });

    const { data: cartData = [] } = useQuery({
        queryKey: ["cart", userId],
        queryFn: () => fetchUserCart(userId),
        enabled: !!userId,
    });
     const apiCartItems = cartData.flatMap((cart) =>
        cart.products.map((cartProduct) => {
            const productDetails = allProducts.find(
                (p) => p.id === cartProduct.productId
            );
            return {
                ...productDetails,
                quantity: cartProduct.quantity,
                cartId: cart.id,
            };
        })
    ).filter((item) => {
        if (!item.id) return false;
        const alreadyInCart = cartItems.some((c) => c.id === item.id);
        return !alreadyInCart;
    });

    const allCheckoutItems = [...cartItems, ...apiCartItems];

    const total = allCheckoutItems.reduce((sum, item) =>
        sum + (item.price * item.quantity), 0);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        cardNumber: "",
        expiry: "",
        cvv: ""
    });
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: ""});
        }
    };
    const handleSubmit = () => {
        const newErrors = {}

        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.email) newErrors.email = "Email is required";
        if (!formData.address) newErrors.address = "Address is required";
        if (!formData.cardNumber) newErrors.cardNumber = "Card Number is required";
        setErrors(newErrors);
        if(Object.keys(newErrors).length > 0) return;
        toast.success("Order Placed Successfully! 🎉");
        navigate("/order-summary");
    };
    return (
        <div className="checkout-page">
            <h2>Checkout</h2>
            <div className="checkout-container">
                <div className="checkout-form">
                    <h3>Shipping Details</h3>
                    <input 
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? "input-error" : ""}/>
                    {errors.name && <p className="error-msg">{errors.name}</p>} 
                    <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "input-error" : ""}
                    />
                    {errors.email && <p className="error-msg">{errors.email}</p>}
                    <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    />
                    <input
                    type="text"
                    name="address"
                    placeholder="Address *"
                    value={formData.address}
                    onChange={handleChange}
                    className={errors.address ? "input-error" : ""}
                    />
                    {errors.address && <p className="error-msg">{errors.address}</p>}
                    <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    />
                    <h3>Payment Details</h3>
                    <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number *"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    className={errors.cardNumber ? "input-error" : ""}
                    />
                    {errors.cardNumber && <p className="error-msg">{errors.cardNumber}</p>}
                    <input
                    type="text"
                    name="expiry"
                    placeholder="Expiry Date (MM/YY)"
                    value={formData.expiry}
                    onChange={handleChange}
                    />
                    <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    value={formData.cvv}
                    onChange={handleChange}
                    />
                    <button className="place-order-btn" onClick={handleSubmit}>
                        Place Order
                    </button>
                </div>
                <div className="checkout-summary">
                    <h3>Order Summary</h3>
                    {allCheckoutItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="checkout-item">
                            <img src={item.image} alt={item.title} width="50" />
                            <div>
                                <p>{item.title.substring(0,25)}...</p>
                                <p>${item.price} * {item.quantity}</p>
                                </div>
                                <p>${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                    ))}
                    <div className="checkout-total">
                        <strong>Total: ${total.toFixed(2)}</strong>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Checkout;