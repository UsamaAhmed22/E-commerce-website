import { useState } from "react";
import { logout } from "../features/authSlice"
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
const UserMenu = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();  
  const { isLoggedIn } = useSelector((state) => state.auth)
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    dispatch(logout())
    toast.success("Logged out!")
    setShowUserMenu(false);
    navigate("/login")
  }

    return(
        <div className="navbar-icons">
        {isLoggedIn ? (
              <div className="user-menu-wrapper">
              <span className="navbar-icon" 
              onClick={() => setShowUserMenu(!showUserMenu)}>
                👤
                </span>
              {showUserMenu && (
                <div className="user-dropdown">
                {/* <Link to="/favourites" className="dropdown-item">
                  ❤️ Favourites
                  </Link> */}
                  <Link to="/orders" className="dropdown-item">
                  📦 My Orders
                  </Link>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
            </div>
            )}
        </div>
          ) : (
            <Link to="/login" className="nav-link">Login</Link>
          )}
          </div>
    )
}

export default UserMenu;