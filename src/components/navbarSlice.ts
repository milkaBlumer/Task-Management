import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  showNavBar: true, // ברירת המחדל: ה-NavBar מוצג
};

const navbarSlice = createSlice({
  name: "navbar",
  initialState,
  reducers: {
    showNavBar: (state) => {
      state.showNavBar = true;
    },
    hideNavBar: (state) => {
      state.showNavBar = false;
    },
  },
});

export const { showNavBar, hideNavBar } = navbarSlice.actions;
export default navbarSlice.reducer;
