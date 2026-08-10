import {
  Package,
  ArrowLeft,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useSelector } from "react-redux";

function Orders() {
  const user = useSelector(
    (state) => state.user?.user
  );

  const orders = JSON.parse(
    localStorage.getItem("orders") || "[]"
  );

  /* =========================================
     NOT LOGGED IN
  ========================================= */

  if (!user) {
    return (
      <main className="orders-page">

        <div className="orders-empty">

          <div className="orders-empty-icon">
            <Package size={42} />
          </div>

          <h1>
            Please sign in
          </h1>

          <p>
            Login to view your order history.
          </p>

          <Link
            to="/login"
            className="orders-button"
          >
            Sign In
          </Link>

        </div>

      </main>
    );
  }

  /* =========================================
     PAGE
  ========================================= */

  return (
    <main className="orders-page">

      <div className="orders-container">

        {/* =====================================
            HEADER
        ====================================== */}

        <div className="orders-header">

          <Link
            to="/account"
            className="orders-back"
          >
            <ArrowLeft size={16} />
            My Account
          </Link>

          <span className="orders-label">
            PURCHASE HISTORY
          </span>

          <h1>
            My Orders
          </h1>

          <p>
            View your previous purchases
            and order details.
          </p>

        </div>

        {/* =====================================
            NO ORDERS
        ====================================== */}

        {orders.length === 0 ? (

          <div className="orders-empty">

            <div className="orders-empty-icon">
              <ShoppingBag size={40} />
            </div>

            <h2>
              No orders yet
            </h2>

            <p>
              Once you complete a purchase,
              your order will appear here.
            </p>

            <Link
              to="/products"
              className="orders-button"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          /* ===================================
             ORDER LIST
          ==================================== */

          <div className="orders-list">

            {orders.map(
              (order, index) => (

                <article
                  className="order-card"
                  key={
                    order.orderNumber ||
                    index
                  }
                >

                  {/* ORDER HEADER */}

                  <div className="order-card-header">

                    <div>

                      <span>
                        ORDER
                      </span>

                      <strong>
                        #
                        {order.orderNumber ||
                          "ORDER"}
                      </strong>

                    </div>

                    <div className="order-status">

                      <CheckCircle2
                        size={15}
                      />

                      {order.status ||
                        "Confirmed"}

                    </div>

                  </div>

                  {/* ORDER DATE */}

                  <div className="order-date">

                    {order.date
                      ? new Date(
                          order.date
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )
                      : "Recent order"}

                  </div>

                  {/* PRODUCTS */}

                  <div className="order-products">

                    {(order.items || []).map(
                      (item, itemIndex) => (

                        <div
                          className="order-product"
                          key={
                            item.id ||
                            itemIndex
                          }
                        >

                          {/* IMAGE */}

                          <div className="order-product-image">

                            {item.image ? (

                              <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                              />

                            ) : (

                              <ShoppingBag
                                size={24}
                              />

                            )}

                          </div>

                          {/* PRODUCT INFO */}

                          <div className="order-product-info">

                            <strong>
                              {item.title}
                            </strong>

                            <span>
                              Quantity:{" "}
                              {item.quantity ||
                                1}
                            </span>

                          </div>

                          {/* ITEM TOTAL */}

                          <strong>

                            $
                            {(
                              Number(
                                item.price || 0
                              ) *
                              Number(
                                item.quantity ||
                                  1
                              )
                            ).toFixed(2)}

                          </strong>

                        </div>

                      )
                    )}

                  </div>

                  {/* ORDER SUMMARY */}

                  <div className="order-summary">

                    <div className="order-summary-details">

                      <span>
                        Subtotal
                      </span>

                      <strong>
                        $
                        {Number(
                          order.subtotal || 0
                        ).toFixed(2)}
                      </strong>

                    </div>

                    <div className="order-summary-details">

                      <span>
                        Tax
                      </span>

                      <strong>
                        $
                        {Number(
                          order.tax || 0
                        ).toFixed(2)}
                      </strong>

                    </div>

                    <div className="order-summary-details">

                      <span>
                        Shipping
                      </span>

                      <strong>
                        {Number(
                          order.shipping || 0
                        ) === 0
                          ? "FREE"
                          : `$${Number(
                              order.shipping
                            ).toFixed(2)}`}
                      </strong>

                    </div>

                    <div className="order-total-row">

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

                  </div>

                </article>

              )
            )}

          </div>

        )}

      </div>

    </main>
  );
}

export default Orders;