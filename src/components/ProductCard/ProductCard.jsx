import "./ProductCard.css";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Star,
  Heart,
  GitCompare,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../../store/cartSlice";

import {
  toggleWishlist,
  toggleComparison,
} from "../../store/productSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const wishlist =
    useSelector(
      (state) => state.products.wishlist
    ) || [];

  const comparison =
    useSelector(
      (state) => state.products.comparison
    ) || [];

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  const isCompared = comparison.some(
    (item) => item.id === product.id
  );

  const handleAddToCart = (event) => {
    event.preventDefault();
    event.stopPropagation();

    dispatch(addToCart(product));
  };

  const handleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();

    dispatch(toggleWishlist(product));
  };

  const handleComparison = (event) => {
    event.preventDefault();
    event.stopPropagation();

    dispatch(toggleComparison(product));
  };

  return (
    <article className="product-card">

      {/* PRODUCT IMAGE */}

      <div className="product-image-wrapper">

        <Link
          to={`/products/${product.id}`}
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-image"
            loading="lazy"
          />
        </Link>

        {/* ACTION BUTTONS */}

        <div className="product-card-actions">

          <button
            type="button"
            className={
              isWishlisted
                ? "icon-button active"
                : "icon-button"
            }
            onClick={handleWishlist}
            title="Add to wishlist"
          >
            <Heart
              size={18}
              fill={
                isWishlisted
                  ? "currentColor"
                  : "none"
              }
            />
          </button>

          <button
            type="button"
            className={
              isCompared
                ? "icon-button active"
                : "icon-button"
            }
            onClick={handleComparison}
            title="Compare product"
          >
            <GitCompare size={18} />
          </button>

        </div>

      </div>

      {/* PRODUCT CONTENT */}

      <div className="product-content">

        <span className="product-category">
          {product.category}
        </span>

        <Link
          to={`/products/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        {/* RATING */}

        <div className="product-rating">

          <Star
            size={16}
            fill="currentColor"
          />

          <span>
            {product.rating}
          </span>

        </div>

        {/* PRICE + CART */}

        <div className="product-bottom">

          <span className="product-price">
            $
            {Number(product.price).toFixed(2)}
          </span>

          <button
            type="button"
            className="add-cart-button"
            onClick={handleAddToCart}
          >
            <ShoppingCart size={18} />
            Add
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;