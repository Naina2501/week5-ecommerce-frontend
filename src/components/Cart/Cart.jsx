import "./Cart.css";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  removeFromCart,
  updateQuantity,
} from "../../store/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartState = useSelector(
    (state) => state.cart
  );

  // Supports either cartItems or items
  const cartItems =
    cartState?.cartItems ||
    cartState?.items ||
    [];

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) *
        Number(item.quantity || 1),
    0
  );

  const tax = subtotal * 0.08;

  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= 100
        ? 0
        : 9.99;

  const total =
    subtotal + tax + shipping;

  const increaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity:
          Number(item.quantity || 1) + 1,
      })
    );
  };

  const decreaseQuantity = (item) => {
    const quantity =
      Number(item.quantity || 1);

    if (quantity <= 1) return;

    dispatch(
      updateQuantity({
        id: item.id,
        quantity: quantity - 1,
      })
    );
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  /* EMPTY CART */

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-container">

          <div className="cart-header">
            <Link
              to="/products"
              className="cart-back"
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </Link>

            <span className="cart-label">
              YOUR BAG
            </span>

            <h1>
              Shopping Cart
            </h1>

            <p>
              Your cart is currently empty.
            </p>
          </div>

          <div className="cart-empty">
            <div className="cart-empty-icon">
              <ShoppingBag size={48} />
            </div>

            <h2>
              Your cart is empty
            </h2>

            <p>
              Looks like you haven't added
              anything to your cart yet.
            </p>

            <Link
              to="/products"
              className="cart-primary-button"
            >
              Start Shopping
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">

      <div className="cart-container">

        {/* HEADER */}

        <div className="cart-header">

          <Link
            to="/products"
            className="cart-back"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>

          <span className="cart-label">
            YOUR BAG
          </span>

          <h1>
            Shopping Cart
          </h1>

          <p>
            {cartItems.length}{" "}
            {cartItems.length === 1
              ? "item"
              : "items"}{" "}
            in your cart
          </p>

        </div>

        {/* CONTENT */}

        <div className="cart-grid">

          {/* ITEMS */}

          <section className="cart-items">

            <div className="cart-items-header">

              <h2>
                Cart Items
              </h2>

              <div className="cart-items-actions">
                <span>
                  {cartItems.length} items
                </span>

                <button
                  type="button"
                  className="clear-cart-button"
                  onClick={() => dispatch(clearCart())}
                >
                  <Trash2 size={16} />
                  Clear Cart
                </button>
              </div>

            </div>

            {cartItems.map((item) => (

              <article
                className="cart-item"
                key={item.id}
              >

                <Link
                  to={`/products/${item.id}`}
                  className="cart-product-image"
                >

                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />
                  ) : (
                    <ShoppingBag size={30} />
                  )}

                </Link>

                <div className="cart-product-info">

                  <span className="cart-product-category">
                    {item.category || "Product"}
                  </span>

                  <Link
                    to={`/products/${item.id}`}
                    className="cart-product-title"
                  >
                    {item.title}
                  </Link>

                  <span className="cart-product-price">
                    $
                    {Number(
                      item.price || 0
                    ).toFixed(2)}
                  </span>

                </div>

                <div className="cart-quantity">

                  <button
                    type="button"
                    onClick={() =>
                      decreaseQuantity(item)
                    }
                  >
                    <Minus size={14} />
                  </button>

                  <span>
                    {item.quantity || 1}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      increaseQuantity(item)
                    }
                  >
                    <Plus size={14} />
                  </button>

                </div>

                <strong className="cart-item-total">
                  $
                  {(
                    Number(item.price || 0) *
                    Number(item.quantity || 1)
                  ).toFixed(2)}
                </strong>

                <button
                  type="button"
                  className="cart-remove"
                  onClick={() =>
                    handleRemove(item.id)
                  }
                >
                  <Trash2 size={17} />
                </button>

              </article>

            ))}

          </section>

          {/* SUMMARY */}

          <aside className="cart-summary">

            <div className="cart-summary-card">

              <div className="cart-summary-header">

                <h2>
                  Order Summary
                </h2>

                <ShoppingBag size={19} />

              </div>

              <div className="cart-summary-rows">

                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <strong>
                    ${subtotal.toFixed(2)}
                  </strong>
                </div>

                <div className="cart-summary-row">
                  <span>Tax</span>
                  <strong>
                    ${tax.toFixed(2)}
                  </strong>
                </div>

                <div className="cart-summary-row">
                  <span>Shipping</span>
                  <strong>
                    {shipping === 0
                      ? "FREE"
                      : `$${shipping.toFixed(2)}`}
                  </strong>
                </div>

              </div>

              <div className="cart-summary-divider" />

              <div className="cart-total">

                <span>
                  Total
                </span>

                <strong>
                  ${total.toFixed(2)}
                </strong>

              </div>

              <button
                type="button"
                className="cart-checkout-button"
                onClick={() =>
                  navigate("/checkout")
                }
              >
                Proceed to Checkout
                <ArrowRight size={17} />
              </button>

              <div className="cart-security">

                <ShieldCheck size={17} />

                <span>
                  Secure checkout and
                  protected payment.
                </span>

              </div>

            </div>

            {subtotal < 100 && (
              <div className="cart-shipping-message">
                Add{" "}
                <strong>
                  ${(100 - subtotal).toFixed(2)}
                </strong>{" "}
                more for{" "}
                <strong>
                  FREE shipping
                </strong>
              </div>
            )}

            {subtotal >= 100 && (
              <div className="cart-shipping-message success">
                ✓ You qualify for{" "}
                <strong>
                  FREE shipping
                </strong>
              </div>
            )}

          </aside>

        </div>

      </div>

    </main>
  );
}

export default Cart;