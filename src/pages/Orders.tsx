import { Link } from "react-router-dom";

interface OrderItem {
  id: number;
  title: string;
  image: string;
  price: number;
  quantity: number;
}
interface Order {
  id: number;
  date: string;
  items: OrderItem[];
  total: number;
}
const Orders = () => {
  const orders: Order[] = JSON.parse(
    localStorage.getItem("orders") || "[]");

  if (orders.length === 0) return (
    <div className="cart-empty">
      <h2>No Orders Yet!</h2>
      <p>You haven't placed any orders</p>
      <Link to="/product" className="continue-shopping-btn">
        Start Shopping
      </Link>
    </div>
  );

  return (
    <div className="orders-page">
      <h2>My Orders ({orders.length})</h2>

      <div className="orders-grid">
      {[...orders].reverse().map((order: Order) => (
        <div key={order.id} className="order-card">
          
          <div className="order-card-header">
            <p><strong>Order ID:</strong> {order.id}</p>
            <p><strong>Date:</strong> {new Date(order.date).toLocaleDateString()}</p>
          </div>

          <div className="order-card-items">
            {order.items.map((item: OrderItem) => (
              <div key={item.id} className="order-card-item">
                <img src={item.image} alt={item.title} width="50" />
                <p>{item.title.substring(0,25)}... × {item.quantity}</p>
                <p>${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="order-card-total">
            <strong>Total: ${order.total.toFixed(2)}</strong>
          </div>

        </div>
      ))}
    </div>
    </div>
  );
};

export default Orders;