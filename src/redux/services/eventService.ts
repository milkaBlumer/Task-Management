import axios from "axios";
import { Event } from "../../models/event";

axios.defaults.baseURL = "http://localhost:8080/api";

export const createEvent = async (event: Event) => {
  try {
    const response = await axios.post(`/events`, event); // to check the path
    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getAllEvent = async () => {
  try {
    const response = await axios.get(`/events`);
    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
  }
};

export const getEventByUserId = async (id: number) => {
  try {
    const response = await axios.get(`/event/${id}`);
    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
  }
};
