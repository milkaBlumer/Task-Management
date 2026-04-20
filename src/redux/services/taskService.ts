import axios from "axios";
import { Task } from "../../models/task";

axios.defaults.baseURL = "http://localhost:8080/api";

export const putTask = async (task: Task, id: number) => {
  console.log(id);
console.log(task);

  const response = await axios.put(`/task/task/${task.id}`, task); 
  return { data: response.data, status: response.status };
};

export const getTasks = async () => {
  try {
    const response = await axios.get(`/task/tasks`); 
    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
  }
};

export const addTask = async (task: Task) => {
  try {
    const response = await axios.post(`/task/task`,task); 
    return { data: response.data, status: response.status };

  } catch (error) {
    console.log(error);
    
  }
}

