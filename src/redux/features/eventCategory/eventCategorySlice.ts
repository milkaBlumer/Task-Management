
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getCategories } from "../../services/eventCategoryService";
import { EventCategory } from "../../../models/eventCategory";

interface EventCategoryState {
  categories: EventCategory[]; // רשימה של אובייקטי EventCategory
  selectedCategory: EventCategory | null; // קטגוריה נבחרת
  error: string;
}

const initialState: EventCategoryState = {
  categories: [],
  selectedCategory: null,
  error: "",
};

const eventCategorySlice = createSlice({
  name: "eventCategory",
  initialState,
  reducers: {
    selectCategory: (state, action: PayloadAction<EventCategory>) => {
      state.selectedCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.categories = action.payload; // פעולה מוצלחת מחזירה רשימת קטגוריות
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.error = action.error.message || "Failed to fetch categories.";
    });
  },
});

export const fetchCategories = createAsyncThunk(
  "eventCategory/fetchCategories",
  async () => {
    const response = await getCategories();
    return response?.data //as EventCategory[]; // הנחה שהשירות מחזיר רשימה
  }
);

export const { selectCategory } = eventCategorySlice.actions;
export default eventCategorySlice.reducer;

