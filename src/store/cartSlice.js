import { createSlice } from "@reduxjs/toolkit";

// Load previously saved cart items
const savedCartItems = localStorage.getItem("cartItems");

const initialState = {
  cartItems: savedCartItems ? JSON.parse(savedCartItems) : [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addItem: (state, action) => {
      const product = action.payload;

      const existingItem = state.cartItems.find(
        (item) => item._id === product._id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          ...product,
          quantity: 1,
        });
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    removeItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload,
      );

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;

      const item = state.cartItems.find((item) => item._id === productId);

      if (item) {
        if (quantity <= 0) {
          state.cartItems = state.cartItems.filter(
            (item) => item._id !== productId,
          );
        } else {
          item.quantity = quantity;
        }
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

export default cartSlice.reducer;
