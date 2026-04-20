import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { TaskCategory, TaskCategoryEvent } from "../../../models/taskCategory";
import { Task } from "../../../models/task";
import { createTaskCategory, getTaskCategoeyById, getTaskCategories, getTaskCategory } from "../../services/taskCategoryService";

export interface TaskCategoryState {
  taskCategories: Task[];
  selectedCategory: TaskCategory | null; // קטגוריה נבחרת
  error: "";
}

interface Event {
  id: number;
  name?: string;
  taskCategory?: TaskCategory[];
  isDefaultList?: number;
}

export interface TaskForSend {

  // id: number;
  taskCategoryName: string;
  event: Event;
}

const initialState = {
  taskCategory:  [{
    id: 0,
    taskCategoryName: "",
    event: {
      id: 0,
      name: "",
      defaultList: true,
    },
  },],

  error: "",
};

export const taskCategorySlice = createSlice({
  name: "taskCategory",
  initialState,
  reducers: {
    setTaskCategory: (state, action) => {
      state.taskCategory.push(action.payload);
    },
  },
  extraReducers: (builder) => {

    builder.addCase(fetchGetTaskCategories.fulfilled, (state, action) => {
      state.taskCategory = action.payload?.data;
    });
    builder.addCase(fetchGetTaskCategories.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
    builder.addCase(fetchAdd.fulfilled, (state, action) => {
      state.taskCategory.push(action.payload?.data); // הוספה לסטייט
    });
   
    builder.addCase(fetchAdd.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
    builder.addCase(fetchGetTaskCategoeyById.fulfilled, (state, action) => {
      state.taskCategory = action.payload?.data;
    });
    builder.addCase(fetchGetTaskCategoeyById.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
  },
});
export const fetchAdd = createAsyncThunk(
  "taskCategory/fetchAdd",
  async (taskCategory: TaskCategoryEvent) => {
    const response = await createTaskCategory(taskCategory);
    setTaskCategory(response?.data);
    console.log(response);
    
    return response;
  }
);

export const fetchGetTaskCategory = createAsyncThunk(
  "taskCategory/fetchGetTaskCategory",
  async (event: Event) => {
    const response = await getTaskCategory(event.id);
    console.log("sent");
    
    return response;
  }
);
export const fetchGetTaskCategories = createAsyncThunk(
  "taskCategory/fetchGetTaskCategory",
  async () => {
    const response = await getTaskCategories();
    console.log("sent");
    
    return response;
  }
);

export const fetchGetTaskCategoeyById = createAsyncThunk(
  "taskCategory,fetchGetTaslCategoryById",
  async (id: number) => {
    const response = await getTaskCategoeyById(id);
    return response;
  }
)

export const { setTaskCategory } = taskCategorySlice.actions;

export default taskCategorySlice.reducer;
