import { useEffect, useState } from "react";

import {
  Lock,
  Mail,
  LogIn,
  Eye,
  EyeOff,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  login,
  clearUserError,
} from "../store/userSlice";

function Login() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const location = useLocation();

  const user = useSelector(
    (state) => state.user?.user
  );

  const authError = useSelector(
    (state) => state.user?.error
  );

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [formError, setFormError] =
    useState("");

  /*
   * If login succeeds,
   * redirect to the page the user
   * originally wanted to visit.
   */
  useEffect(() => {
    if (user) {
      const redirectTo =
        location.state?.from || "/";

      navigate(redirectTo, {
        replace: true,
      });
    }
  }, [
    user,
    navigate,
    location.state,
  ]);

  /*
   * Clear Redux error when component
   * is opened.
   */
  useEffect(() => {
    dispatch(clearUserError());
  }, [dispatch]);

  const handleSubmit = (event) => {
    event.preventDefault();

    setFormError("");

    dispatch(clearUserError());

    // Validation

    if (!email.trim()) {
      setFormError(
        "Please enter your email address."
      );
      return;
    }

    if (!email.includes("@")) {
      setFormError(
        "Please enter a valid email address."
      );
      return;
    }

    if (!password) {
      setFormError(
        "Please enter your password."
      );
      return;
    }

    if (password.length < 6) {
      setFormError(
        "Password must contain at least 6 characters."
      );
      return;
    }

    // Login

    dispatch(
      login({
        email: email.trim(),
        password,
      })
    );
  };

  const displayError =
    formError || authError;

  return (
    <main className="auth-page">

      <div className="auth-wrapper">

        {/* =================================
            LEFT SHOWCASE
        ================================= */}

        <section className="auth-showcase">

          <div className="auth-brand">

            <div className="auth-brand-icon">
              <ShoppingBag size={22} />
            </div>

            <span>Shopora</span>

          </div>

          <div className="auth-showcase-content">

            <span className="auth-badge">
              ✦ PREMIUM SHOPPING
            </span>

            <h1>
              Everything you love,
              <br />
              <span>in one place.</span>
            </h1>

            <p>
              Discover products you'll love,
              enjoy seamless shopping, and
              manage everything from one account.
            </p>

            <div className="auth-benefits">

              <div>
                <span>✓</span>
                Secure shopping experience
              </div>

              <div>
                <span>✓</span>
                Personalized product discovery
              </div>

              <div>
                <span>✓</span>
                Easy order management
              </div>

            </div>

          </div>

          <div className="auth-showcase-footer">
            © 2026 Shopora. All rights reserved.
          </div>

        </section>

        {/* =================================
            LOGIN FORM
        ================================= */}

        <section className="auth-form-section">

          <div className="auth-form-container">

            {/* Mobile Logo */}

            <div className="mobile-auth-logo">

              <div className="auth-brand-icon">
                <ShoppingBag size={21} />
              </div>

              <span>Shopora</span>

            </div>

            {/* Heading */}

            <div className="auth-heading">

              <span className="auth-small-label">
                WELCOME BACK
              </span>

              <h2>
                Sign in to your account
              </h2>

              <p>
                Enter your details to continue
                shopping.
              </p>

            </div>

            {/* Form */}

            <form
              className="modern-auth-form"
              onSubmit={handleSubmit}
              noValidate
            >

              {/* EMAIL */}

              <div className="modern-field">

                <label htmlFor="login-email">
                  Email address
                </label>

                <div className="modern-input">

                  <Mail size={18} />

                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(
                        event.target.value
                      );

                      setFormError("");

                      if (authError) {
                        dispatch(
                          clearUserError()
                        );
                      }
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div className="modern-field">

                <div className="field-label-row">

                  <label htmlFor="login-password">
                    Password
                  </label>

                  <button
                    type="button"
                    className="forgot-password"
                    onClick={() =>
                      setFormError(
                        "Password reset is simulated in this frontend."
                      )
                    }
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="modern-input">

                  <Lock size={18} />

                  <input
                    id="login-password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(event) => {
                      setPassword(
                        event.target.value
                      );

                      setFormError("");

                      if (authError) {
                        dispatch(
                          clearUserError()
                        );
                      }
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(
                        (previous) =>
                          !previous
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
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

              {/* ERROR */}

              {displayError && (
                <div className="auth-form-error">

                  <span>!</span>

                  {displayError}

                </div>
              )}

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="modern-auth-button"
              >

                <span>
                  Sign In
                </span>

                <ArrowRight size={19} />

              </button>

            </form>

            {/* Divider */}

            <div className="auth-divider">
              <span>OR</span>
            </div>

            {/* Register */}

            <div className="auth-create">

              <span>
                Don't have an account?
              </span>

              <Link to="/register">
                Create account
              </Link>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Login;