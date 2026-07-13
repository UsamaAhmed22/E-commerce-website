import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, addToCart } from "../features/cartSlice";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchUserCart, fetchProducts, updateCart, deleteCart } from "../api/products";
import toast from "react-hot-toast";

const Cart = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const { userId } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const { data: allProducts = [] } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const { data: cartData = [] } = useQuery({
    queryKey: ["cart", userId],
    queryFn: () => fetchUserCart(userId),
    enabled: !!userId,
  });
  const updateMutation = useMutation({
  mutationFn: updateCart,
  onSuccess: (data, variables) => {
    queryClient.setQueryData(["cart", userId], (oldCarts) => {
      return oldCarts.map((cart) => {
        if (cart.id === variables.cartId) {
          return { ...cart, products: variables.products };
        }
        return cart;
      });
    });
    },
    onError: () => {
      toast.error("Failed to update cart!");
    }
  });
  const deleteMutation = useMutation({
  mutationFn: deleteCart,
  onSuccess: (data, cartId) => {
    queryClient.setQueryData(["cart", userId], (oldCarts) => {
      return oldCarts.filter((cart) => cart.id !== cartId);
    });
    },
    onError: () => {
      toast.error("Failed to remove cart!");
    }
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

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );
  const apiTotal = apiCartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );
  const total = cartTotal + apiTotal;
  const totalItemsCount = cartItems.length + apiCartItems.length;

  if (cartItems.length === 0 && apiCartItems.length === 0)
    return (
      <div className="cart-empty">
        <h2>🛒 Cart is Empty!</h2>
        <p>Add some products to get started</p>
        <Link to="/product" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </div>
    );

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Cart ({totalItemsCount} items)</h2>

      <div className="cart-container">
        <div className="cart-items-list">
          {apiCartItems.map((item) => (
            <div key={`api-${item.id}`} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="cart-item-content">
                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  <p className="cart-item-price">${item.price}</p>
                </div>
                <div className="cart-item-actions">
                  <div className="cart-quantity-selector">
                    <button onClick={() => {
                      const newQty = item.quantity - 1;
                      const cart = cartData.find((c) => c.id === item.cartId);
                      if (newQty === 0) {
                        deleteMutation.mutate(item.cartId); 
                        return;
                      }
                      const updatedProducts = cart.products.map((p) =>
                      p.productId === item.id ? { ...p, quantity: newQty } : p);
                      updateMutation.mutate({
                        cartId: item.cartId, 
                        products: updatedProducts
                      });
                    }}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => {
                      const cart = cartData.find((c) => c.id === item.cartId);
                      const updatedProducts = cart.products.map((p) =>
                      p.productId === item.id ? { ...p, quantity: item.quantity + 1  } : p);
                      updateMutation.mutate({
                        cartId: item.cartId,
                        products: updatedProducts
                      });
                    }}>+</button>
                  </div>
                  <p className="cart-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    className="cart-remove-btn"
                    onClick={() => {
                      const cart = cartData.find((c) => c.id === item.cartId);
                      const updatedProducts = cart.products.filter(
                        (p) => p.productId !== item.id
                      );

                      if (updatedProducts.length === 0) {
                        deleteMutation.mutate(item.cartId);
                      } else {
                        updateMutation.mutate({
                          cartId: item.cartId,
                          products: updatedProducts
                        });
                        toast.error("Removed from Cart! 🛒");
                      }
                      }}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          {cartItems.map((item) => (
            <div className="cart-item" key={`${item.id}-${item.size}`}>
              <div className="cart-item-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="cart-item-content">
                <div className="cart-item-info">
                  <h3>{item.title}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  {item.size && (
                    <p className="cart-item-size">Size: <span>{item.size}</span></p>
                  )}
                  <p className="cart-item-price">${item.price}</p>
                </div>
                <div className="cart-item-actions">
                  <div className="cart-quantity-selector">
                    <button onClick={() => {
                      if (item.quantity === 1) {
                        dispatch(removeFromCart({ id: item.id, size: item.size }));
                        toast.error("Removed from Cart! 🛒");
                      } else {
                        dispatch(addToCart({ product: item, quantity: -1 }));
                      }
                    }}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() =>
                      dispatch(addToCart({ product: item, quantity: 1 }))
                    }>+</button>
                  </div>
                  <p className="cart-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    className="cart-remove-btn"
                    onClick={() => {
                      dispatch(removeFromCart({ id: item.id, size: item.size }));
                      toast.error("Removed from Cart! 🛒");
                    }}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary-box">
          <h3>Order Summary</h3>
          <div className="cart-summary-row">
            <span>Items ({totalItemsCount})</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="cart-summary-row">
            <span>Delivery</span>
            <span className="free-delivery">FREE</span>
          </div>
          <div className="cart-summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout
          </Link>
          <Link to="/product" className="continue-shopping-link">
            ← Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Cart;