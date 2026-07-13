import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import OrderSummary from "./pages/OrderSummary";
import Favourites from "./pages/Favourites";
import Login from "./pages/Login";
import { Toaster } from "react-hot-toast";
import Footer from "./component/Footer";
import ProtectedRoute from "./component/ProtectedRoute";
import Orders from "./pages/Orders";
import { toggletheme } from "./features/themeSlice";
import { useDispatch, useSelector } from "react-redux";
import Signup from "./pages/Signup";
import useOnlineStatus from "./hooks/useOnlineStatus";
import WelcomeModal from "./component/WelcomeModal";

const App = () => {
  const theme = useSelector((state) => state.theme);
  const isOnline = useOnlineStatus();
  return (
    <div style={{ background: theme === "dark" ? "black" : "white"}}>
      {!isOnline && (
        <div className="offline-banner">
          📡 No internet connection! Please check your network.
          </div>
      )}
      <Toaster position="top-right" />
      <WelcomeModal />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product/>} />
        <Route path="/cart" element=
        {<ProtectedRoute>
        <Cart />
        </ProtectedRoute>}
         />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={
          <ProtectedRoute>
          <Checkout />
          </ProtectedRoute>}
          />
        <Route path="/order-summary" element={
          <ProtectedRoute>
          <OrderSummary />
          </ProtectedRoute>}
          />
          <Route path="/orders" element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          } />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;