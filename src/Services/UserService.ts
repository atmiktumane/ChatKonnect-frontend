import axios from "axios";
import { errorNotification } from "../Utils/NotificationService";
import { getLocalStorageItem } from "../Utils/LocalStorage";

const apiUrl = import.meta.env.VITE_API_BASE_URL;

const currentUser = getLocalStorageItem("user");

const config = {
  headers: {
    Authorization: `Bearer ${currentUser.token}`,
  },
};

// POST : SignUp API
const signupAPI = async (user_data: any) => {
  try {
    const response = await axios.post(`${apiUrl}/api/user/register`, user_data);

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to Signup");

    throw new Error("An unexpected error occurred : ", error);
  }
};

// POST : Login API
const loginAPI = async (login_data: any) => {
  try {
    const response = await axios.post(`${apiUrl}/api/user/login`, login_data);

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to Login");

    throw new Error("An unexpected error occurred : ", error);
  }
};

// GET : All users API
const getAllUsersAPI = async (searchUser: string) => {
  try {
    const response = await axios.get(
      `${apiUrl}/api/user/all-users?search=${searchUser}`,
      config
    );

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to fetch all users");

    throw new Error("An unexpected error occurred : ", error);
  }
};

export { signupAPI, loginAPI, getAllUsersAPI };
