import {
  GitCompare,
  Trash2,
  ShoppingCart,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import {
  clearComparison,
  toggleComparison,
} from "../store/productSlice";

import { addToCart } from "../store/cartSlice";

import { Link } from "react-router-dom";

function Compare() {
  const dispatch = useDispatch();

  const comparison =
    useSelector(
      (state) => state.products.comparison
    ) || [];

  if (comparison.length === 0) {
    return (
      <main className="compare-page">
        <div className="compare-empty">

          <GitCompare size={55} />

          <h1>No Products to Compare</h1>

          <p>
            Add up to three products to compare
            their features and prices.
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

  return (
    <main className="compare-page">

      <div className="compare-container">

        <div className="compare-header">

          <div>
            <p className="section-label">
              PRODUCT COMPARISON
            </p>

            <h1>Compare Products</h1>

            <p>
              Comparing {comparison.length} of 3
              products
            </p>
          </div>

          <button
            type="button"
            className="clear-compare-button"
            onClick={() =>
              dispatch(clearComparison())
            }
          >
            <Trash2 size={17} />
            Clear All
          </button>

        </div>

        <div className="comparison-table-wrapper">

          <table className="comparison-table">

            <thead>

              <tr>

                <th>
                  Feature
                </th>

                {comparison.map((product) => (
                  <th key={product.id}>

                    <div className="compare-product">

                      <button
                        type="button"
                        className="remove-compare"
                        onClick={() =>
                          dispatch(
                            toggleComparison(
                              product
                            )
                          )
                        }
                        title="Remove"
                      >
                        ×
                      </button>

                      <img
                        src={product.thumbnail}
                        alt={product.title}
                      />

                      <Link
                        to={`/products/${product.id}`}
                      >
                        {product.title}
                      </Link>

                    </div>

                  </th>
                ))}

              </tr>

            </thead>

            <tbody>

              <tr>
                <td>Price</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    <strong className="compare-price">
                      $
                      {Number(
                        product.price
                      ).toFixed(2)}
                    </strong>
                  </td>
                ))}
              </tr>

              <tr>
                <td>Rating</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    ⭐ {product.rating}
                  </td>
                ))}
              </tr>

              <tr>
                <td>Category</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    {product.category}
                  </td>
                ))}
              </tr>

              <tr>
                <td>Brand</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    {product.brand || "N/A"}
                  </td>
                ))}
              </tr>

              <tr>
                <td>Stock</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    {product.stock > 0
                      ? `${product.stock} available`
                      : "Out of stock"}
                  </td>
                ))}
              </tr>

              <tr>
                <td>Discount</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    {product.discountPercentage
                      ? `${Number(
                          product.discountPercentage
                        ).toFixed(0)}%`
                      : "0%"}
                  </td>
                ))}
              </tr>

              <tr>
                <td>Warranty</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    {product.warrantyInformation ||
                      "Not specified"}
                  </td>
                ))}
              </tr>

              <tr>
                <td>Shipping</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    {product.shippingInformation ||
                      "Standard shipping"}
                  </td>
                ))}
              </tr>

              <tr>
                <td>Return Policy</td>

                {comparison.map((product) => (
                  <td key={product.id}>
                    {product.returnPolicy ||
                      "Standard returns"}
                  </td>
                ))}
              </tr>

              <tr>
                <td></td>

                {comparison.map((product) => (
                  <td key={product.id}>

                    <button
                      type="button"
                      className="compare-cart-button"
                      onClick={() =>
                        dispatch(
                          addToCart(product)
                        )
                      }
                      disabled={product.stock === 0}
                    >
                      <ShoppingCart
                        size={17}
                      />

                      {product.stock === 0
                        ? "Out of Stock"
                        : "Add to Cart"}
                    </button>

                  </td>
                ))}

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </main>
  );
}

export default Compare;