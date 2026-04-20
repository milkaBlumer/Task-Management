import axios from "axios";

axios.defaults.baseURL = "http://localhost:8080/api"; 

export const getCategories = async () => {
  try {
    const response = await axios.get(`/category/eventCategory`, {
      validateStatus: (status) => {
        return status < 500;
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

