import "./Header.css";
import { Link, useNavigate } from "react-router-dom";

import {
  ShoppingCart,
  User,
  Heart,
  GitCompare,
  LogIn,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/userSlice";

import { useState } from "react";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [mobileMenu, setMobileMenu] = useState(false);

  const { user, isAuthenticated } = useSelector(
    (state) => state.user
  );

  const cartItems =
    useSelector((state) => state.cart.items) || [];

  const wishlist =
    useSelector(
      (state) => state.products.wishlist
    ) || [];

  const comparison =
    useSelector(
      (state) => state.products.comparison
    ) || [];

  const handleLogout = () => {
    dispatch(logout());

    setMobileMenu(false);

    navigate("/");
  };

  return (
    <header className="main-header">

      <div className="header-container">

        {/* LOGO */}

        <Link
          to="/"
          className="header-logo"
          onClick={() => setMobileMenu(false)}
        >
          <div className="header-logo-icon">
            🛍️
          </div>

          <span>Shopora</span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav className="header-nav">

          <Link to="/">
            Home
          </Link>

          <Link to="/products">
            Products
          </Link>

          <Link
            to="/wishlist"
            className="header-icon-link"
          >
            <Heart size={18} />

            {wishlist.length > 0 && (
              <span className="header-badge">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/compare"
            className="header-icon-link"
          >
            <GitCompare size={18} />

            {comparison.length > 0 && (
              <span className="header-badge">
                {comparison.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="header-icon-link"
          >
            <ShoppingCart size={19} />

            {cartItems.length > 0 && (
              <span className="header-badge">
                {cartItems.length}
              </span>
            )}
          </Link>

        </nav>

        {/* DESKTOP USER */}

        <div className="header-user">

          {isAuthenticated ? (
            <>

              <div className="header-user-info">

                <div className="header-avatar">
                  {user?.name
                    ?.charAt(0)
                    ?.toUpperCase() || "U"}
                </div>

                <span>
                  {user?.name || "User"}
                </span>

              </div>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Logout
              </button>

            </>
          ) : (
            <>

              <Link
                to="/login"
                className="login-button"
              >
                <LogIn size={17} />
                Login
              </Link>

              <Link
                to="/register"
                className="register-button"
              >
                Register
              </Link>

            </>
          )}

        </div>

        {/* MOBILE BUTTON */}

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() =>
            setMobileMenu(!mobileMenu)
          }
        >
          {mobileMenu ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>

      </div>

      {/* MOBILE MENU */}

      {mobileMenu && (
        <div className="mobile-menu">

          <Link
            to="/"
            onClick={() => setMobileMenu(false)}
          >
            Home
          </Link>

          <Link
            to="/products"
            onClick={() => setMobileMenu(false)}
          >
            Products
          </Link>

          <Link
            to="/wishlist"
            onClick={() => setMobileMenu(false)}
          >
            ❤️ Wishlist
          </Link>

          <Link
            to="/compare"
            onClick={() => setMobileMenu(false)}
          >
            ⇄ Compare
          </Link>

          <Link
            to="/cart"
            onClick={() => setMobileMenu(false)}
          >
            🛒 Cart
          </Link>

          {isAuthenticated ? (
            <button
              type="button"
              className="mobile-logout"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() =>
                  setMobileMenu(false)
                }
              >
                <LogIn size={17} />
                Login
              </Link>

              <Link
                to="/register"
                onClick={() =>
                  setMobileMenu(false)
                }
              >
                Register
              </Link>
            </>
          )}

        </div>
      )}

    </header>
  );
}

export default Header;