import {
  CheckCircle2,
  Package,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useSelector } from "react-redux";

function OrderSuccess() {
  const user = useSelector(
    (state) => state.user?.user
  );

  const order = JSON.parse(
    localStorage.getItem("last_order") || "null"
  );

  /* =========================================
     NO ORDER
  ========================================= */

  if (!order) {
    return (
      <main className="success-page">

        <div className="success-card">

          <div className="success-icon">
            <ShoppingBag size={48} />
          </div>

          <span className="success-label">
            ORDER INFORMATION
          </span>

          <h1>
            No order found
          </h1>

          <p className="success-message">
            You haven't placed an order yet.
          </p>

          <div className="success-actions">

            <Link
              to="/products"
              className="success-primary-button"
            >
              Start Shopping
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/"
              className="success-secondary-button"
            >
              Back to Home
            </Link>

          </div>

        </div>

      </main>
    );
  }

  /* =========================================
     EMAIL
  ========================================= */

  const customerEmail =
    user?.email ||
    order.customer?.email ||
    order.email ||
    "your email";

  /* =========================================
     ITEMS
  ========================================= */

  const itemCount =
    order.items?.reduce(
      (total, item) =>
        total +
        Number(item.quantity || 1),
      0
    ) || 0;

  /* =========================================
     RETURN
  ========================================= */

  return (
    <main className="success-page">

      <div className="success-card">

        {/* SUCCESS ICON */}

        <div className="success-icon">
          <CheckCircle2 size={48} />
        </div>

        {/* LABEL */}

        <span className="success-label">
          ORDER CONFIRMED
        </span>

        {/* TITLE */}

        <h1>
          Thank you for your order!
        </h1>

        {/* MESSAGE */}

        <p className="success-message">

          Your order has been successfully
          placed. We've sent your order
          details to{" "}

          <strong>
            {customerEmail}
          </strong>

          .

        </p>

        {/* ORDER NUMBER */}

        <div className="order-number">

          <span>
            Order Number
          </span>

          <strong>
            #{order.orderNumber}
          </strong>

        </div>

        {/* DETAILS */}

        <div className="success-details">

          {/* DELIVERY */}

          <div className="success-detail">

            <Package size={20} />

            <div>

              <span>
                Delivery
              </span>

              <strong>
                {order.shippingDate ||
                  "3–5 business days"}
              </strong>

            </div>

          </div>

          {/* ITEMS */}

          <div className="success-detail">

            <ShoppingBag size={20} />

            <div>

              <span>
                Items
              </span>

              <strong>
                {itemCount}{" "}
                {itemCount === 1
                  ? "item"
                  : "items"}
              </strong>

            </div>

          </div>

        </div>

        {/* TOTAL */}

        <div className="success-total">

          <span>
            Total Paid
          </span>

          <strong>
            $
            {Number(
              order.total || 0
            ).toFixed(2)}
          </strong>

        </div>

        {/* STATUS */}

        <div className="success-confirmation">

          <CheckCircle2 size={17} />

          <span>
            Payment and order confirmation
            completed successfully.
          </span>

        </div>

        {/* ACTIONS */}

        <div className="success-actions">

          <Link
            to="/products"
            className="success-primary-button"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/orders"
            className="success-secondary-button"
          >
            View My Orders
          </Link>

          <Link
            to="/"
            className="success-secondary-button"
          >
            Back to Home
          </Link>

        </div>

      </div>

    </main>
  );
}

export default OrderSuccess;