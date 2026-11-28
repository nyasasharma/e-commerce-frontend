import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userInfo: localStorage.getItem("userInfo")
    ? JSON.parse(localStorage.getItem("userInfo"))
    : null,

  userToken: localStorage.getItem("jwtToken") || null,

  isAuthenticated: !!localStorage.getItem("jwtToken"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setCredentials: (state, action) => {
      state.userInfo = action.payload.user;
      state.userToken = action.payload.token;
      state.isAuthenticated = true;

      localStorage.setItem("userInfo", JSON.stringify(action.payload.user));

      localStorage.setItem("jwtToken", action.payload.token);
    },

    logout: (state) => {
      state.userInfo = null;
      state.userToken = null;
      state.isAuthenticated = false;

      localStorage.removeItem("userInfo");
      localStorage.removeItem("jwtToken");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;

export default authSlice.reducer;
