
import { createSlice } from "@reduxjs/toolkit";
import { User } from "../../../models/user";

export interface EventState {
  value: number;
}

const initialState = {
  eventDetails: {
    id: -1,
    name: "",
    user: {} as User,
  },
  error: "",
};

export const eventDetailSlice = createSlice({
  name: "eventDetails",
  initialState,
  reducers: {
    setEvent: (state, action) => {
      state.eventDetails = action.payload; 
    },
  },

});

export const { setEvent } = eventDetailSlice.actions;

export default eventDetailSlice.reducer;
