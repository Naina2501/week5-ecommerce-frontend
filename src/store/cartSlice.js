import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  try {
    const savedCart = localStorage.getItem("ecommerce_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
};

const initialState = {
  items: loadCart(),
  discountCode: "",
  discountAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === product.id
      );

      const quantity = product.quantity || 1;

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity,
        });
      }

      localStorage.setItem(
        "ecommerce_cart",
        JSON.stringify(state.items)
      );
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      localStorage.setItem(
        "ecommerce_cart",
        JSON.stringify(state.items)
      );
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      const item = state.items.find(
        (item) => item.id === id
      );

      if (!item) return;

      if (quantity <= 0) {
        state.items = state.items.filter(
          (item) => item.id !== id
        );
      } else {
        item.quantity = quantity;
      }

      localStorage.setItem(
        "ecommerce_cart",
        JSON.stringify(state.items)
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.discountCode = "";
      state.discountAmount = 0;

      localStorage.removeItem("ecommerce_cart");
    },

    applyDiscount: (state, action) => {
      const code = action.payload
        .trim()
        .toUpperCase();

      if (code === "SAVE10") {
        state.discountCode = code;
        state.discountAmount = 10;
      } else {
        state.discountCode = "";
        state.discountAmount = 0;
      }
    },

    removeDiscount: (state) => {
      state.discountCode = "";
      state.discountAmount = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyDiscount,
  removeDiscount,
} = cartSlice.actions;

export default cartSlice.reducer;