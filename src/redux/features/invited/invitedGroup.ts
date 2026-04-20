import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addGroup, getInvited } from "../../services/invitedService";
import { InvitedGroup } from "../../../models/invitedGroup";

const initialState = {
  InvitedGroup: [
    {
      id: 0,
      groupName: "",
      invitedList: [
        {
          id: -1,
          name: "",
          email: "",
        },
      ],
    },
  ],
  error: "",
};

const invitedGroupSlice = createSlice({
  name: "invitedGroup",
  initialState,
  reducers: {
    setAddGroup: (state, action) => {
      state.InvitedGroup.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchInvited.fulfilled, (state, action) => {
      state.InvitedGroup = action.payload?.data;
    });
    builder.addCase(fetchInvited.rejected, (state, action) => {
      state.error = action.error.message || "Failed to fetch invited.";
    });
    builder.addCase(fetchAddGroup.fulfilled, (state, action) => {
      if(state.InvitedGroup.length == 0){
        state.InvitedGroup = action.payload?.data;
      }else{
        state.InvitedGroup.push(action.payload?.data);
      }
    });
    builder.addCase(fetchAddGroup.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
  },
});

export const fetchInvited = createAsyncThunk(
  "invitedGroup/fetchInvited",
  async () => {
    const response = await getInvited();
    return response;
  }
);

export const fetchAddGroup = createAsyncThunk(
  "invitedGroup/fetchAddGroup",
  async (group: InvitedGroup) => {
    console.log(group);
    
    const response = await addGroup(group);
    return response;
  }
);

export const {setAddGroup} = invitedGroupSlice.actions;
export default invitedGroupSlice.reducer;
