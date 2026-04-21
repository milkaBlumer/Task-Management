import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  showFooter: true, // ברירת המחדל: ה-Footer מוצג
};

const footerSlice = createSlice({
  name: "footer",
  initialState,
  reducers: {
    showFooter: (state) => {
      state.showFooter = true;
    },
    hideFooter: (state) => {
      state.showFooter = false;
    },
  },
});

export const { showFooter, hideFooter } = footerSlice.actions;
export default footerSlice.reducer;
