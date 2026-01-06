import { createSlice } from "@reduxjs/toolkit";
import { LOGGED_IN, USER_DATA } from "../util/constants";

const loggedIn = localStorage.getItem(LOGGED_IN) == 1;

const initUserData = {
  name: null,
  username: null,
};
const userData = JSON.parse(localStorage.getItem(USER_DATA)) || {
  ...initUserData,
};

const initialState = {
  loggedIn,
  userData,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      const payload = action.payload;
      const userData = {
        name: payload.name,
        username: payload.username,
      };

      state.loggedIn = true;
      state.userData = userData;
      localStorage.setItem(LOGGED_IN, 1);
      localStorage.setItem(USER_DATA, JSON.stringify(userData));
    },

    logout(state) {
      state.loggedIn = false;
      state.userData = { ...initUserData };

      localStorage.setItem(LOGGED_IN, 0);
      localStorage.removeItem(USER_DATA);
    },
  },
});

export const authSliceReducers = authSlice.reducer;
export const authActions = authSlice.actions;
