import { useState } from "react";

import {
  User,
  Mail,
  Lock,
  UserPlus,
  Eye,
  EyeOff,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import { useDispatch } from "react-redux";
import { register } from "../store/userSlice";

import {
  Link,
  useNavigate,
} from "react-router-dom";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError(
        "Please fill in all required fields."
      );
      return;
    }

    if (!form.email.includes("@")) {
      setError(
        "Please enter a valid email address."
      );
      return;
    }

    if (form.password.length < 6) {
      setError(
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (
      form.password !==
      form.confirmPassword
    ) {
      setError(
        "Passwords do not match."
      );
      return;
    }

    dispatch(
      register({
        name: form.name,
        email: form.email,
        password: form.password,
      })
    );

    navigate("/");
  };

  return (
    <main className="auth-page">

      <div className="auth-wrapper auth-register">

        {/* LEFT */}

        <section className="auth-showcase">

          <div className="auth-brand">

            <div className="auth-brand-icon">
              <ShoppingBag size={22} />
            </div>

            <span>Shopora</span>

          </div>

          <div className="auth-showcase-content">

            <span className="auth-badge">
              ✦ JOIN OUR COMMUNITY
            </span>

            <h1>
              Your next favorite
              <br />
              <span>thing is waiting.</span>
            </h1>

            <p>
              Create your free account and
              unlock a smarter, simpler way
              to shop online.
            </p>

            <div className="auth-benefits">

              <div>
                <span>✓</span>
                Save your favorite products
              </div>

              <div>
                <span>✓</span>
                Track your shopping activity
              </div>

              <div>
                <span>✓</span>
                Faster checkout experience
              </div>

            </div>

          </div>

          <div className="auth-showcase-footer">
            © 2026 Shopora. All rights reserved.
          </div>

        </section>

        {/* RIGHT */}

        <section className="auth-form-section">

          <div className="auth-form-container">

            <div className="mobile-auth-logo">

              <div className="auth-brand-icon">
                <ShoppingBag size={21} />
              </div>

              <span>Shopora</span>

            </div>

            <div className="auth-heading">

              <span className="auth-small-label">
                GET STARTED
              </span>

              <h2>Create your account</h2>

              <p>
                Join Shopora and start shopping
                today.
              </p>

            </div>

            <form
              className="modern-auth-form"
              onSubmit={handleSubmit}
            >

              {/* NAME */}

              <div className="modern-field">

                <label htmlFor="register-name">
                  Full name
                </label>

                <div className="modern-input">

                  <User size={18} />

                  <input
                    id="register-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    autoComplete="name"
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div className="modern-field">

                <label htmlFor="register-email">
                  Email address
                </label>

                <div className="modern-input">

                  <Mail size={18} />

                  <input
                    id="register-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div className="modern-field">

                <label htmlFor="register-password">
                  Password
                </label>

                <div className="modern-input">

                  <Lock size={18} />

                  <input
                    id="register-password"
                    name="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Minimum 6 characters"
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* CONFIRM PASSWORD */}

              <div className="modern-field">

                <label htmlFor="confirm-password">
                  Confirm password
                </label>

                <div className="modern-input">

                  <Lock size={18} />

                  <input
                    id="confirm-password"
                    name="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={
                      form.confirmPassword
                    }
                    onChange={handleChange}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* ERROR */}

              {error && (
                <div className="auth-form-error">
                  <span>!</span>
                  {error}
                </div>
              )}

              {/* BUTTON */}

              <button
                type="submit"
                className="modern-auth-button"
              >
                <span>Create Account</span>

                <ArrowRight size={19} />
              </button>

            </form>

            <div className="auth-create">

              <span>
                Already have an account?
              </span>

              <Link to="/login">
                Sign in
              </Link>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Register;