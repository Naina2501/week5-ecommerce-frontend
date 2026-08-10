import { createSlice } from "@reduxjs/toolkit";

let savedUser = null;
try {
  savedUser = JSON.parse(
    localStorage.getItem("ecommerce_user") || "null"
  );
} catch {
  savedUser = null;
}

let savedAccount = null;
try {
  savedAccount = JSON.parse(
    localStorage.getItem("ecommerce_account") || "null"
  );
} catch {
  savedAccount = null;
}

const initialState = {
  user: savedUser || null,
  account: savedAccount || null,
  isAuthenticated: !!savedUser,
  error: null,
};

const userSlice = createSlice({
  name: "user",

  initialState,

  reducers: {
    register: (state, action) => {
      const { name, email, password } =
        action.payload;

      const account = {
        name,
        email,
        password,
      };

      state.account = account;
      state.user = {
        name,
        email,
      };

      state.isAuthenticated = true;
      state.error = null;

      localStorage.setItem(
        "ecommerce_account",
        JSON.stringify(account)
      );

      localStorage.setItem(
        "ecommerce_user",
        JSON.stringify(state.user)
      );
    },

    login: (state, action) => {
      const { email, password } =
        action.payload;

      const account = state.account;

      if (
        account &&
        account.email === email &&
        account.password === password
      ) {
        state.user = {
          name: account.name,
          email: account.email,
        };

        state.isAuthenticated = true;
        state.error = null;

        localStorage.setItem(
          "ecommerce_user",
          JSON.stringify(state.user)
        );
      } else {
        state.error =
          "Invalid email or password.";
      }
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;

      localStorage.removeItem(
        "ecommerce_user"
      );
    },

    clearUserError: (state) => {
      state.error = null;
    },
  },
});

export const {
  register,
  login,
  logout,
  clearUserError,
} = userSlice.actions;

export default userSlice.reducer;