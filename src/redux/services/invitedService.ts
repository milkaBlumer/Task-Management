import axios from "axios";
import { Invited } from "../../models/invited";
import { InvitedGroup } from "../../models/invitedGroup";

axios.defaults.baseURL = "http://localhost:8080/api";

export const getInvited = async () => {
  try {
    const response = await axios.get(`/invitedGroup/invitedGroups`, {
      validateStatus: (status) => {
        return status < 500;
      },
    });
    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
  }
};

export const getAllInvited = async () => {
  try {
    const response = await axios.get(`/invited/inviteds`, {
      validateStatus: (status) => {
        return status < 500;
      },
    });
    return { data: response.data, status: response.status };
  } catch (error) {
    console.log(error);
  }
};

export const addInvited = async (invited: Invited) => {
  console.log(invited);
  
  const response = await axios.post(`/invited/invited`, invited);
  return { data: response.data, status: response.status };
};

export const addGroup = async (group: InvitedGroup) => {

  const id = group.user?.id;
    
  const response = await axios.post(`/user/invited/${id}`,group);
  console.log(response);
  
  return { data: response.data, status: response.status };
}