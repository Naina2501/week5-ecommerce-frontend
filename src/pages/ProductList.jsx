import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  setProducts,
  setLoading,
  setError,
} from "../store/productSlice";

import { getProducts } from "../services/api";

import ProductCard from "../components/ProductCard/ProductCard";
import ProductFilters from "../components/common/ProductFilters";
import SearchAutocomplete from "../components/common/SearchAutocomplete";

function ProductList() {
  const dispatch = useDispatch();

  const {
    products,
    loading,
    error,
    searchTerm,
    category,
    minPrice,
    maxPrice,
    minRating,
    sortBy,
  } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));

        const data = await getProducts();

        dispatch(setProducts(data));
      } catch (error) {
        dispatch(
          setError(
            "Unable to load products."
          )
        );
      }
    };

    if (products.length === 0) {
      fetchProducts();
    }
  }, [dispatch, products.length]);

  const categories = useMemo(() => {
    return [
      ...new Set(
        products.map(
          (product) => product.category
        )
      ),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // SEARCH

    if (searchTerm.trim()) {
      const search = searchTerm
        .toLowerCase()
        .trim();

      result = result.filter(
        (product) =>
          product.title
            .toLowerCase()
            .includes(search) ||
          product.category
            .toLowerCase()
            .includes(search) ||
          product.description
            .toLowerCase()
            .includes(search)
      );
    }

    // CATEGORY

    if (category !== "all") {
      result = result.filter(
        (product) =>
          product.category === category
      );
    }

    // PRICE

    result = result.filter(
      (product) =>
        product.price >= minPrice &&
        product.price <= maxPrice
    );

    // RATING

    if (minRating > 0) {
      result = result.filter(
        (product) =>
          product.rating >= minRating
      );
    }

    // SORT

    switch (sortBy) {
      case "price-low":
        result.sort(
          (a, b) => a.price - b.price
        );
        break;

      case "price-high":
        result.sort(
          (a, b) => b.price - a.price
        );
        break;

      case "name-asc":
        result.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      case "name-desc":
        result.sort((a, b) =>
          b.title.localeCompare(a.title)
        );
        break;

      case "rating":
        result.sort(
          (a, b) => b.rating - a.rating
        );
        break;

      default:
        break;
    }

    return result;
  }, [
    products,
    searchTerm,
    category,
    minPrice,
    maxPrice,
    minRating,
    sortBy,
  ]);

  return (
    <main className="products-page">

      <section className="products-header">

        <div>
          <p className="section-label">
            OUR COLLECTION
          </p>

          <h1>
            Explore Products
          </h1>

          <p>
            Find exactly what you're
            looking for.
          </p>
        </div>

      </section>

      <div className="catalog-toolbar">

        <SearchAutocomplete />

        <span className="result-count">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1
            ? "product"
            : "products"}
        </span>

      </div>

      <div className="catalog-layout">

        <ProductFilters
          categories={categories}
        />

        <section className="catalog-results">

          {loading && (
            <div className="loading-container">
              <div className="spinner"></div>

              <p>
                Loading products...
              </p>
            </div>
          )}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {!loading &&
            !error &&
            filteredProducts.length === 0 && (
              <div className="empty-results">

                <div>
                  🔍
                </div>

                <h2>
                  No products found
                </h2>

                <p>
                  Try changing your
                  search or filters.
                </p>

              </div>
            )}

          {!loading &&
            !error &&
            filteredProducts.length > 0 && (
              <div className="product-grid">

                {filteredProducts.map(
                  (product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  )
                )}

              </div>
            )}

        </section>

      </div>

    </main>
  );
}

export default ProductList;