import axios from "axios";
import { LoginUser, User } from "../../models/user";
import { InvitedGroup } from "../../models/invitedGroup";

axios.defaults.baseURL = "http://localhost:8080/api";


export const getInvitedList = async (id: number) => {
  try{
    const response = await axios.get(`/user/invited/${id}`);
    console.log(response.data);
    
    return { data: response.data, status: response.status };

  }catch(error){
    console.log(error);
    
  }

}

export const getUserByName = async (user: LoginUser) => {
  try {
    const response = await axios.post(`/user/user`, user, {
      validateStatus: (status) => {
        return status < 500;
      },
    });
    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
  }
};

export const login = async (user: LoginUser) => {
  try {
    const response = await axios.post(`/user/login`, user);
    return { data: response.data, status: response.status };
  } catch (error) {

    console.log(error);
  }
};

export const createUser = async (user: User) => {
  const response = await axios.post("/user/users", user); 
  return { data: response.data, status: response.status };
};

export const updateUser = async (id: number, user: User) => {
  const response = await axios.put(`/user/user/${id}`, user); 
  return { data: response.data, status: response.status };
};

export const deleteUser = async (id: number) => {
  const response = await axios.delete(`/user/user/${id}`); 
  return { data: response.data, status: response.status };
};

export const addInvitedGroup = async (group: InvitedGroup) => {
  const id = localStorage.getItem("userId")
    ? Number(localStorage.getItem("userId")!) 
    : null;
  const response = await axios.post(`/user/invited/${id}`,group);
  return { data: response.data, status: response.status };


}
