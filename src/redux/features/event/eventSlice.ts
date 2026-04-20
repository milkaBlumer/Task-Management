import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createEvent,
  getAllEvent,
  getEventByUserId,
} from "../../services/eventService";
import { User } from "../../../models/user";
import { Event } from "../../../models/event";


export interface EventState {
  value: number;
}

const initialState = {
  event: [
    {
      id: -1,
      name: "",
      user: {} as User
    },
  ],
  error: "",
};

export const eventSlice = createSlice({
  name: "event",
  initialState,
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAddEvent.fulfilled, (state, action) => {
      if(state.event == null){
        state.event = action.payload?.data;
      }else{
        state.event.push(action.payload?.data)
      }
    });
    builder.addCase(fetchAddEvent.rejected, (state, action) => {
      state.error = action.error.message || "";
    });

    builder.addCase(fetchEventsByUserId.fulfilled, (state, action) => {
      state.event = action.payload?.data;
    });
    builder.addCase(fetchEventsByUserId.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
   
  },
});

export const fetchAddEvent = createAsyncThunk(
  "event/fetchAddEvent",
  async (event: Event) => {
    
    const response = await createEvent(event);
    return response;
  }
);

export const fetchEvents = createAsyncThunk("event/fetchEvents", async () => {
  const response = await getAllEvent();
  return response;
});

export const fetchEventsByUserId = createAsyncThunk(
  "event/fetchEventsByUserId",
  async (id: number) => {
    const response = await getEventByUserId(id);

    return response;
  }
);

export default eventSlice.reducer;
