import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { LoginUser, User } from "../../../models/user";
import { createUser, getInvitedList, login } from "../../services/usersService";

const initialState = {

  user: (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "");
    } catch {
      return {
        id: -1,
        firstName: "",
        lastName: "",
        mail: "",
        password: "",
        invitedGroup: [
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
      };
    }
  })(),
  error: "",
};

export const fetchCreate = createAsyncThunk(
  "user/fetchCreate",
  async (user: User) => {
    const response = await createUser(user);
    return response;
  }
);

export const fetchLogin = createAsyncThunk(
  "user/fetchLogin",
  async (user: LoginUser) => {
    const response = await login(user);

    console.log({ response });

    return response;
  }
);

export const fetchInvitedList = createAsyncThunk(
  "user/fetchInvitedList",
  async (user: User) => {
    const response = await getInvitedList(user.id);
    console.log({ response });
    return response;
  }
);

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = {
        id: -1,
        firstName: "",
        lastName: "",
        mail: "",
        password: "",
      };
      localStorage.removeItem("user");
    },
    setUser: (state, action) => {
      state.user = action.payload; 
    },
  },
  extraReducers: (builder) => {
    console.log(fetchLogin);
    builder.addCase(fetchCreate.fulfilled, (state, action) => {
      state.user = action.payload.data;
    });
    builder.addCase(fetchCreate.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
    builder.addCase(fetchLogin.fulfilled, (state, action) => {
      state.user = action.payload?.data;
    });
    builder.addCase(fetchLogin.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
    builder.addCase(fetchInvitedList.fulfilled, (state, action) => {
      state.user.invitedGroups = action.payload?.data;
    });
    builder.addCase(fetchInvitedList.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
    
  },
});

export const { logout, setUser } = userSlice.actions;

export default userSlice.reducer;
