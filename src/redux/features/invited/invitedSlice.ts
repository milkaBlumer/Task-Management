import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addInvited, getAllInvited } from "../../services/invitedService";
import { Invited } from "../../../models/invited";

const initialState = {
  invited: [
    {
      id: -1,
      name: "",
      email: "",
      group: {
        id: 0,
        groupName: "",
      },
    },
  ],
  error: "",
};

const invitedSlice = createSlice({
  name: "invited",
  initialState,
  reducers: {
    
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllInvited.fulfilled, (state, action) => {
      state.invited = action.payload?.data;
    });
    builder.addCase(fetchAllInvited.rejected, (state, action) => {
      state.error = action.error.message || "Failed to fetch invited.";
    });
    builder.addCase(fetchAddInvited.fulfilled, (state, action) => {
      state.invited.push(action.payload?.data);
    });
    builder.addCase(fetchAddInvited.rejected, (state, action) => {
      state.error = action.error.message || "Failed to fetch invited.";
    });
  },
});

export const fetchAllInvited = createAsyncThunk(
  "invited/fetchAllInvited",
  async () => {
    const response = await getAllInvited();
    return response;
  }
);

export const fetchAddInvited = createAsyncThunk(
  "invited/fetchAddInvited",
  async (invited: Invited) => {
    const response = await addInvited(invited);
    return response;
  }
);
//export const {} = invitedSlice.actions;
export default invitedSlice.reducer;
