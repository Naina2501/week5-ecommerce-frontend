import { useState } from "react";
import {
  CreditCard,
  Lock,
  MapPin,
  User,
  CheckCircle,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../../store/cartSlice";
import { Link, useNavigate } from "react-router-dom";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);

  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});

  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone =
        "Enter a valid 10-digit phone number";
    }

    if (!form.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!form.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!/^\d{5,6}$/.test(form.zip)) {
      newErrors.zip = "Enter a valid ZIP/PIN code";
    }

    const card = form.cardNumber.replace(/\s/g, "");

    if (!/^\d{16}$/.test(card)) {
      newErrors.cardNumber =
        "Card number must contain 16 digits";
    }

    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) {
      newErrors.expiry =
        "Use MM/YY format";
    }

    if (!/^\d{3,4}$/.test(form.cvv)) {
      newErrors.cvv =
        "Enter a valid CVV";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    const orderNumber = Date.now().toString().slice(-8);

    const order = {
      orderNumber,
      date: new Date().toISOString(),
      status: "Confirmed",
      customer: {
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        phone: form.phone,
      },
      items,
      subtotal,
      shipping,
      tax,
      total,
      shippingDate: "3–5 business days",
    };

    const existingOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    localStorage.setItem(
      "orders",
      JSON.stringify([order, ...existingOrders])
    );

    localStorage.setItem(
      "last_order",
      JSON.stringify(order)
    );

    dispatch(clearCart());
    navigate("/order-success", { replace: true });
  };

  if (items.length === 0 && !submitted) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <h1>Your cart is empty</h1>

          <p>
            Add some products before proceeding
            to checkout.
          </p>

          <Link
            to="/products"
            className="primary-button"
          >
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="checkout-page">
        <div className="order-success">

          <div className="success-icon">
            <CheckCircle size={55} />
          </div>

          <h1>Order Confirmed!</h1>

          <p>
            Thank you for your purchase.
            Your order has been successfully
            placed.
          </p>

          <div className="order-number">
            Order #{Date.now().toString().slice(-8)}
          </div>

          <Link
            to="/products"
            className="primary-button"
          >
            Continue Shopping
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">

      <div className="checkout-container">

        <div className="checkout-heading">
          <p className="section-label">
            SECURE CHECKOUT
          </p>

          <h1>Complete Your Order</h1>

          <p>
            Enter your details to place your
            order.
          </p>
        </div>

        <form
          className="checkout-layout"
          onSubmit={handleSubmit}
        >

          <section className="checkout-form">

            {/* CONTACT */}

            <div className="checkout-card">

              <div className="checkout-card-title">
                <User size={20} />

                <div>
                  <h2>Contact Information</h2>
                  <p>
                    Where can we reach you?
                  </p>
                </div>
              </div>

              <div className="form-grid">

                <FormField
                  label="First Name"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  error={errors.firstName}
                />

                <FormField
                  label="Last Name"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  error={errors.lastName}
                />

                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                />

                <FormField
                  label="Phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  error={errors.phone}
                />

              </div>

            </div>

            {/* ADDRESS */}

            <div className="checkout-card">

              <div className="checkout-card-title">
                <MapPin size={20} />

                <div>
                  <h2>Shipping Address</h2>
                  <p>
                    Where should we deliver?
                  </p>
                </div>
              </div>

              <div className="form-grid">

                <FormField
                  label="Address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  error={errors.address}
                  full
                />

                <FormField
                  label="City"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  error={errors.city}
                />

                <FormField
                  label="State"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  error={errors.state}
                />

                <FormField
                  label="ZIP / PIN Code"
                  name="zip"
                  value={form.zip}
                  onChange={handleChange}
                  error={errors.zip}
                />

              </div>

            </div>

            {/* PAYMENT */}

            <div className="checkout-card">

              <div className="checkout-card-title">
                <CreditCard size={20} />

                <div>
                  <h2>Payment Details</h2>
                  <p>
                    Your payment information is
                    secure.
                  </p>
                </div>
              </div>

              <div className="form-grid">

                <FormField
                  label="Card Number"
                  name="cardNumber"
                  value={form.cardNumber}
                  onChange={handleChange}
                  error={errors.cardNumber}
                  full
                  placeholder="1234 5678 9012 3456"
                />

                <FormField
                  label="Expiry"
                  name="expiry"
                  value={form.expiry}
                  onChange={handleChange}
                  error={errors.expiry}
                  placeholder="MM/YY"
                />

                <FormField
                  label="CVV"
                  name="cvv"
                  value={form.cvv}
                  onChange={handleChange}
                  error={errors.cvv}
                  placeholder="123"
                  type="password"
                />

              </div>

              <div className="payment-security">
                <Lock size={16} />

                <span>
                  This is a simulated payment.
                  No real payment will be
                  processed.
                </span>
              </div>

            </div>

            <button
              type="submit"
              className="place-order-button"
            >
              Place Order · ${total.toFixed(2)}
            </button>

          </section>

          {/* SUMMARY */}

          <aside className="checkout-summary">

            <h2>Your Order</h2>

            <div className="checkout-products">

              {items.map((item) => (
                <div
                  className="checkout-product"
                  key={item.id}
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                  />

                  <div>
                    <strong>
                      {item.title}
                    </strong>

                    <span>
                      Qty: {item.quantity}
                    </span>
                  </div>

                  <b>
                    $
                    {(
                      Number(item.price) *
                      item.quantity
                    ).toFixed(2)}
                  </b>
                </div>
              ))}

            </div>

            <div className="summary-divider" />

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>
                ${subtotal.toFixed(2)}
              </strong>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <strong>
                {shipping === 0
                  ? "FREE"
                  : `$${shipping.toFixed(2)}`}
              </strong>
            </div>

            <div className="summary-row">
              <span>Tax</span>
              <strong>
                ${tax.toFixed(2)}
              </strong>
            </div>

            <div className="summary-divider" />

            <div className="summary-total">
              <span>Total</span>

              <strong>
                ${total.toFixed(2)}
              </strong>
            </div>

          </aside>

        </form>

      </div>

    </main>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder = "",
  full = false,
}) {
  return (
    <div
      className={
        full
          ? "form-field full"
          : "form-field"
      }
    >
      <label htmlFor={name}>
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "input-error" : ""}
      />

      {error && (
        <span className="field-error">
          {error}
        </span>
      )}
    </div>
  );
}

export default Checkout;