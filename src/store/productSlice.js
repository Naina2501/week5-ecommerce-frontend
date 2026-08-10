import { createSlice } from "@reduxjs/toolkit";

const savedWishlist =
  JSON.parse(
    localStorage.getItem("ecommerce_wishlist")
  ) || [];

const savedComparison =
  JSON.parse(
    localStorage.getItem("ecommerce_comparison")
  ) || [];

const initialState = {
  // Products
  products: [],

  // Loading / errors
  loading: false,
  error: null,

  // Search
  searchTerm: "",

  // Filters
  category: "all",
  minPrice: 0,
  maxPrice: 1000,
  minRating: 0,

  // Sorting
  sortBy: "default",

  // Wishlist
  wishlist: savedWishlist,

  // Product comparison
  comparison: savedComparison,
};

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {
    /* =========================
       PRODUCTS
    ========================= */

    setProducts: (state, action) => {
      state.products = action.payload;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setError: (state, action) => {
      state.error = action.payload;
    },

    /* =========================
       SEARCH
    ========================= */

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    /* =========================
       FILTERS
    ========================= */

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setMinPrice: (state, action) => {
      state.minPrice = Number(action.payload);
    },

    setMaxPrice: (state, action) => {
      state.maxPrice = Number(action.payload);
    },

    setMinRating: (state, action) => {
      state.minRating = Number(action.payload);
    },

    /* =========================
       SORTING
    ========================= */

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },

    /* =========================
       RESET FILTERS
    ========================= */

    resetFilters: (state) => {
      state.searchTerm = "";
      state.category = "all";
      state.minPrice = 0;
      state.maxPrice = 1000;
      state.minRating = 0;
      state.sortBy = "default";
    },

    /* =========================
       WISHLIST
    ========================= */

    toggleWishlist: (state, action) => {
      const product = action.payload;

      const exists = state.wishlist.some(
        (item) => item.id === product.id
      );

      if (exists) {
        state.wishlist =
          state.wishlist.filter(
            (item) => item.id !== product.id
          );
      } else {
        state.wishlist.push(product);
      }

      localStorage.setItem(
        "ecommerce_wishlist",
        JSON.stringify(state.wishlist)
      );
    },

    /* =========================
       COMPARISON
    ========================= */

    toggleComparison: (state, action) => {
      const product = action.payload;

      const exists = state.comparison.some(
        (item) => item.id === product.id
      );

      if (exists) {
        state.comparison =
          state.comparison.filter(
            (item) => item.id !== product.id
          );
      } else if (state.comparison.length < 3) {
        state.comparison.push(product);
      }

      localStorage.setItem(
        "ecommerce_comparison",
        JSON.stringify(state.comparison)
      );
    },

    clearComparison: (state) => {
      state.comparison = [];

      localStorage.removeItem(
        "ecommerce_comparison"
      );
    },
  },
});

export const {
  setProducts,
  setLoading,
  setError,

  setSearchTerm,

  setCategory,
  setMinPrice,
  setMaxPrice,
  setMinRating,

  setSortBy,
  resetFilters,

  toggleWishlist,

  toggleComparison,
  clearComparison,
} = productSlice.actions;

export default productSlice.reducer;