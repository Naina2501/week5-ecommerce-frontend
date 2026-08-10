import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Check,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../store/cartSlice";
import { toggleWishlist } from "../store/productSlice";

import ProductCard from "../components/ProductCard/ProductCard";

function ProductDetail() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const products = useSelector(
    (state) => state.products.products
  );

  const wishlist = useSelector(
    (state) => state.products.wishlist
  );

  const [quantity, setQuantity] = useState(1);

  const [selectedImage, setSelectedImage] =
    useState(0);

  const [added, setAdded] = useState(false);

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  const isWishlisted = wishlist.some(
    (item) => item.id === product?.id
  );

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
  }, [id]);

  const images = useMemo(() => {
    if (!product) return [];

    if (product.images?.length) {
      return product.images;
    }

    return [product.thumbnail];
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products
      .filter(
        (item) =>
          item.category === product.category &&
          item.id !== product.id
      )
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <main className="product-not-found">
        <h1>Product not found</h1>

        <p>
          The product you're looking for doesn't
          exist.
        </p>

        <Link
          to="/products"
          className="primary-button"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  const discount =
    product.discountPercentage || 0;

  const originalPrice =
    discount > 0
      ? product.price /
        (1 - discount / 100)
      : product.price;

  const handleQuantity = (value) => {
    if (value < 1) return;

    if (
      product.stock &&
      value > product.stock
    ) {
      return;
    }

    setQuantity(value);
  };

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...product,
        quantity,
      })
    );

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product.id));
  };

  return (
    <main className="product-detail-page">

      <div className="product-detail-container">

        <Link
          to="/products"
          className="back-link"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <section className="product-detail">

          {/* IMAGE GALLERY */}

          <div className="product-gallery">

            <div className="main-product-image">

              <img
                src={images[selectedImage]}
                alt={product.title}
              />

            </div>

            <div className="thumbnail-list">

              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={
                    selectedImage === index
                      ? "thumbnail active"
                      : "thumbnail"
                  }
                  onClick={() =>
                    setSelectedImage(index)
                  }
                >
                  <img
                    src={image}
                    alt={`${product.title} ${
                      index + 1
                    }`}
                  />
                </button>
              ))}

            </div>

          </div>

          {/* PRODUCT INFO */}

          <div className="product-detail-info">

            <span className="detail-category">
              {product.category}
            </span>

            <h1>{product.title}</h1>

            <div className="detail-rating">

              <div className="stars">
                {[1, 2, 3, 4, 5].map(
                  (star) => (
                    <Star
                      key={star}
                      size={18}
                      fill={
                        star <=
                        Math.round(
                          product.rating
                        )
                          ? "currentColor"
                          : "none"
                      }
                    />
                  )
                )}
              </div>

              <span>
                {product.rating} / 5
              </span>

              <span className="review-count">
                ({product.reviews?.length || 0}{" "}
                reviews)
              </span>

            </div>

            <div className="detail-price">

              <span className="current-price">
                ${product.price.toFixed(2)}
              </span>

              {discount > 0 && (
                <>
                  <span className="original-price">
                    ${originalPrice.toFixed(2)}
                  </span>

                  <span className="discount-badge">
                    -{Math.round(discount)}%
                  </span>
                </>
              )}

            </div>

            <p className="detail-description">
              {product.description}
            </p>

            {/* STOCK */}

            <div className="stock-status">

              <Check size={17} />

              {product.stock > 0
                ? `${product.stock} items in stock`
                : "Out of stock"}

            </div>

            {/* QUANTITY */}

            <div className="quantity-section">

              <span>Quantity</span>

              <div className="quantity-control">

                <button
                  type="button"
                  onClick={() =>
                    handleQuantity(
                      quantity - 1
                    )
                  }
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    handleQuantity(
                      quantity + 1
                    )
                  }
                >
                  <Plus size={16} />
                </button>

              </div>

            </div>

            {/* ACTIONS */}

            <div className="product-actions">

              <button
                type="button"
                className="detail-cart-button"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {added ? (
                  <>
                    <Check size={20} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={20} />
                    Add to Cart
                  </>
                )}
              </button>

              <button
                type="button"
                className={
                  isWishlisted
                    ? "wishlist-button active"
                    : "wishlist-button"
                }
                onClick={handleWishlist}
                aria-label="Add to wishlist"
              >
                <Heart
                  size={22}
                  fill={
                    isWishlisted
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>

            </div>

            <div className="product-features">

              <div>
                🚚
                <span>
                  Free delivery on eligible
                  orders
                </span>
              </div>

              <div>
                🔒
                <span>
                  Secure and protected
                  checkout
                </span>
              </div>

              <div>
                ↩️
                <span>
                  Easy returns within 30 days
                </span>
              </div>

            </div>

          </div>

        </section>

        {/* REVIEWS */}

        <section className="reviews-section">

          <div className="reviews-header">

            <div>
              <p className="section-label">
                CUSTOMER FEEDBACK
              </p>

              <h2>
                Reviews & Ratings
              </h2>
            </div>

            <div className="overall-rating">

              <strong>
                {product.rating}
              </strong>

              <div>
                <div className="stars">
                  ⭐⭐⭐⭐⭐
                </div>

                <span>
                  Based on customer ratings
                </span>
              </div>

            </div>

          </div>

          <div className="reviews-list">

            {product.reviews?.length > 0 ? (
              product.reviews.map(
                (review, index) => (
                  <article
                    className="review-card"
                    key={index}
                  >
                    <div className="review-top">

                      <strong>
                        {review.reviewerName ||
                          "Verified Customer"}
                      </strong>

                      <span>
                        {review.rating} ⭐
                      </span>

                    </div>

                    <p>
                      {review.comment}
                    </p>

                    <small>
                      {review.date
                        ? new Date(
                            review.date
                          ).toLocaleDateString()
                        : "Recently"}
                    </small>

                  </article>
                )
              )
            ) : (
              <p className="no-reviews">
                No reviews available yet.
              </p>
            )}

          </div>

        </section>

        {/* RELATED PRODUCTS */}

        {relatedProducts.length > 0 && (
          <section className="related-section">

            <div className="related-header">

              <div>
                <p className="section-label">
                  YOU MAY ALSO LIKE
                </p>

                <h2>
                  Related Products
                </h2>
              </div>

              <Link to="/products">
                View All →
              </Link>

            </div>

            <div className="product-grid">
              {relatedProducts.map(
                (item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                  />
                )
              )}
            </div>

          </section>
        )}

      </div>

    </main>
  );
}

export default ProductDetail;