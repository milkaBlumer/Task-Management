
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { addTask, getTasks, putTask } from "../../services/taskService";
import { Task } from "../../../models/task";
import { Status } from "../../../models/status";
import { Priority } from "../../../models/priority";

const initialState = {
  tasks: [
    {
      id: 1,
      title: "Fix Bug #123",
      description: "Resolve the login issue",
      status: Status.to_do,
      deadline: new Date().toString(),
      priority: Priority.unimportant,
      taskCategory:{
        id: 0,
        raskCategoryName: "",
        event: {}
      },   
    },
  ],
  error: "",
};


export const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    updateTaskLocally: (state, action: PayloadAction<{ id: number; updates: Partial<Task> }>) => {
      const updatedTask = action.payload;
      const taskIndex = state.tasks.findIndex((task) => task.id === updatedTask.id);

      if (taskIndex !== -1) {
        state.tasks[taskIndex] = { ...state.tasks[taskIndex], ...updatedTask };
      }

    },
  },
  extraReducers: (builder) => {
    builder.addCase(updateTaskOnServer.fulfilled, (state, action) => {
      const updatedTask = action.payload;
      const taskIndex = state.tasks.findIndex((task) => task.id === updatedTask.id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex] = updatedTask; // מעדכנים את הסטייט עם נתוני השרת
      }
    });
    builder.addCase(updateTaskOnServer.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
    builder.addCase(getAllTasks.fulfilled, (state, action) =>{
      state.tasks = action.payload?.data;
    });
    builder.addCase(getAllTasks.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
    builder.addCase(fetchAddTask.fulfilled, (state, action) =>{
      state.tasks.push(action.payload?.data);
    });
    builder.addCase(fetchAddTask.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
    builder.addCase(updateTask.fulfilled, (state, action) => {
      const updatedTask = action.payload.data;
      const taskIndex = state.tasks.findIndex((task) => task.id === updatedTask.id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex] = updatedTask; // מעדכנים את הסטייט עם נתוני השרת
      }
    });
    builder.addCase(updateTask.rejected, (state, action) => {
      state.error = action.error.message || "";
    });
  },

});


export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async (task: Task) => {
    const response = await putTask(task, task?.id);
    return response;
  }
);

export const updateTaskOnServer = createAsyncThunk(
  "tasks/updateTaskOnServer",
  async (task: Task) => {
    const response = await putTask(task, task.id); // קריאה לשרת
    return response.data; // הנחת החזרת המשימה המעודכנת
  }
);

export const getAllTasks = createAsyncThunk(
  "tasks/getAllTasks",
  async () =>{
    const response = await getTasks();    
    return response;
  }
);
export const fetchAddTask = createAsyncThunk(
  "tasks/fetchAddTask",
  async (task: Task) =>{
    const response = await addTask(task);     
    return response;
  }
);

export const { updateTaskLocally } = taskSlice.actions;

export default taskSlice.reducer;

