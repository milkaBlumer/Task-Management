import axios from "axios"

import { TaskCategoryEvent } from "../../models/taskCategory";

axios.defaults.baseURL = 'http://localhost:8080/api';

export const createTaskCategory = async (taskCategory: TaskCategoryEvent) => {
    try {
      console.log(taskCategory);
      
      const response = await axios.post(`taskCategory/taskCategory`, taskCategory);      
      console.log(response);
      return { data: response.data, status: response.status };
    } catch (error) {
  
      console.log(error);
    }
  };

export const getTaskCategory = async (id: number) => {
  try {
    const response = await axios.get(`/taskCategory/categories/${id}`); 
    console.log("12");
         
      console.log(response);
      return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
    
  }
};
export const getTaskCategories = async () => {
  try {
    const response = await axios.get(`/taskCategory/taskCategories`); 

    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
    
  }
};

export const getTaskCategoeyById = async (id: number) => {
  try {
    const response = await axios.get(`/taskCategory/categories/${id}`); 

    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
    
  }
}