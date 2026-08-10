import {
  User,
  Mail,
  Package,
  Heart,
  LogOut,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { logout } from "../store/userSlice";

function Account() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector(
    (state) => state.user?.user
  );

  const orders = JSON.parse(
    localStorage.getItem("orders") || "[]"
  );

  const lastOrder = JSON.parse(
    localStorage.getItem("last_order") || "null"
  );

  /*
   * If an older version of the app only saved
   * last_order, include it in the account page.
   */
  const allOrders =
    orders.length > 0
      ? orders
      : lastOrder
        ? [lastOrder]
        : [];

  const handleLogout = () => {
    dispatch(logout());

    navigate("/login", {
      replace: true,
    });
  };

  /*
   * Not logged in
   */
  if (!user) {
    return (
      <main className="account-page">

        <div className="account-empty">

          <div className="account-empty-icon">
            <User size={40} />
          </div>

          <h1>
            Sign in to your account
          </h1>

          <p>
            Login to view your profile,
            orders, wishlist, and more.
          </p>

          <Link
            to="/login"
            className="account-primary-button"
          >
            Sign In
            <ArrowRight size={17} />
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="account-page">

      <div className="account-container">

        {/* =================================
            HEADER
        ================================= */}

        <div className="account-header">

          <div>

            <span className="account-label">
              MY ACCOUNT
            </span>

            <h1>
              Welcome back,
              <br />
              {user.name || "Shopper"}
            </h1>

          </div>

          <button
            type="button"
            className="account-logout-button"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </button>

        </div>

        {/* =================================
            PROFILE
        ================================= */}

        <section className="account-profile">

          <div className="account-avatar">
            {(user.name || "U")
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="account-profile-info">

            <h2>
              {user.name || "Shopper"}
            </h2>

            <div>
              <Mail size={15} />
              {user.email}
            </div>

          </div>

        </section>

        {/* =================================
            QUICK ACTIONS
        ================================= */}

        <div className="account-actions">

          <Link
            to="/orders"
            className="account-action-card"
          >

            <div className="account-action-icon">
              <Package size={21} />
            </div>

            <div>
              <strong>
                My Orders
              </strong>

              <span>
                {allOrders.length}{" "}
                {allOrders.length === 1
                  ? "order"
                  : "orders"}
              </span>
            </div>

            <ArrowRight size={17} />

          </Link>

          <Link
            to="/wishlist"
            className="account-action-card"
          >

            <div className="account-action-icon">
              <Heart size={21} />
            </div>

            <div>
              <strong>
                Wishlist
              </strong>

              <span>
                Saved products
              </span>
            </div>

            <ArrowRight size={17} />

          </Link>

          <Link
            to="/products"
            className="account-action-card"
          >

            <div className="account-action-icon">
              <ShoppingBag size={21} />
            </div>

            <div>
              <strong>
                Continue Shopping
              </strong>

              <span>
                Explore products
              </span>
            </div>

            <ArrowRight size={17} />

          </Link>

        </div>

        {/* =================================
            ORDER HISTORY
        ================================= */}

        <section className="account-orders">

          <div className="account-section-heading">

            <div>

              <span>
                PURCHASES
              </span>

              <h2>
                Recent Orders
              </h2>

            </div>

            {allOrders.length > 0 && (
              <Link to="/orders">
                View all
                <ArrowRight size={15} />
              </Link>
            )}

          </div>

          {allOrders.length === 0 ? (

            <div className="account-no-orders">

              <Package size={35} />

              <h3>
                No orders yet
              </h3>

              <p>
                Your completed orders will
                appear here.
              </p>

              <Link
                to="/products"
                className="account-primary-button"
              >
                Start Shopping
              </Link>

            </div>

          ) : (

            <div className="account-order-list">

              {allOrders
                .slice(0, 5)
                .map((order, index) => (

                  <div
                    className="account-order"
                    key={
                      order.orderNumber ||
                      index
                    }
                  >

                    <div className="account-order-icon">
                      <Package size={20} />
                    </div>

                    <div className="account-order-info">

                      <strong>
                        #
                        {order.orderNumber ||
                          "ORDER"}
                      </strong>

                      <span>
                        {order.items?.length ||
                          0}{" "}
                        items
                      </span>

                    </div>

                    <div className="account-order-total">

                      <span>
                        Total
                      </span>

                      <strong>
                        $
                        {Number(
                          order.total || 0
                        ).toFixed(2)}
                      </strong>

                    </div>

                    <span className="order-status">
                      Confirmed
                    </span>

                  </div>

                ))}

            </div>

          )}

        </section>

      </div>

    </main>
  );
}

export default Account;