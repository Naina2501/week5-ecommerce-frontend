import {
  Heart,
  ShoppingCart,
  Trash2,
} from "lucide-react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  toggleWishlist,
} from "../store/productSlice";

import {
  addToCart,
} from "../store/cartSlice";

import { Link } from "react-router-dom";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlist =
    useSelector(
      (state) => state.products.wishlist
    ) || [];

  return (
    <main className="wishlist-page">

      <div className="wishlist-container">

        <div className="wishlist-heading">

          <div className="wishlist-heading-icon">
            <Heart
              size={25}
              fill="currentColor"
            />
          </div>

          <div>
            <p className="section-label">
              YOUR FAVORITES
            </p>

            <h1>Wishlist</h1>

            <p>
              {wishlist.length} saved{" "}
              {wishlist.length === 1
                ? "product"
                : "products"}
            </p>
          </div>

        </div>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">

            <Heart size={50} />

            <h2>
              Your wishlist is empty
            </h2>

            <p>
              Save products you love and
              find them here later.
            </p>

            <Link
              to="/products"
              className="primary-button"
            >
              Browse Products
            </Link>

          </div>
        ) : (

          <div className="wishlist-grid">

            {wishlist.map((product) => (

              <article
                className="wishlist-card"
                key={product.id}
              >

                <Link
                  to={`/products/${product.id}`}
                  className="wishlist-image"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />
                </Link>

                <div className="wishlist-content">

                  <span>
                    {product.category}
                  </span>

                  <Link
                    to={`/products/${product.id}`}
                  >
                    <h2>
                      {product.title}
                    </h2>
                  </Link>

                  <strong>
                    $
                    {Number(
                      product.price
                    ).toFixed(2)}
                  </strong>

                  <div className="wishlist-actions">

                    <button
                      type="button"
                      onClick={() =>
                        dispatch(
                          addToCart(product)
                        )
                      }
                    >
                      <ShoppingCart
                        size={16}
                      />
                      Add to Cart
                    </button>

                    <button
                      type="button"
                      className="wishlist-remove"
                      onClick={() =>
                        dispatch(
                          toggleWishlist(
                            product
                          )
                        )
                      }
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>

    </main>
  );
}

export default Wishlist;