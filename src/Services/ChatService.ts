import axios from "axios";
import { errorNotification } from "../Utils/NotificationService";
import { getLocalStorageItem } from "../Utils/LocalStorage";

const apiUrl = import.meta.env.VITE_API_BASE_URL;

const currentUser = getLocalStorageItem("user");

const postAPIConfig = {
  headers: {
    "Content-type": "application/json",
    Authorization: `Bearer ${currentUser.token}`,
  },
};

const getAPIConfig = {
  headers: {
    Authorization: `Bearer ${currentUser.token}`,
  },
};

// POST : Access Chat API
const accessChatAPI = async (userId: string) => {
  try {
    const response = await axios.post(
      `${apiUrl}/api/chat`,
      { userId: userId },
      postAPIConfig
    );

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to access chat");

    throw new Error("An unexpected error occurred : ", error);
  }
};

// Get : Fetch All Chat API
const getAllChatsAPI = async () => {
  try {
    const response = await axios.get(`${apiUrl}/api/chat`, getAPIConfig);

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to fetch all chats");

    throw new Error("An unexpected error occurred : ", error);
  }
};

// POST : Create Group Chat API
const createGroupAPI = async (groupName: string, usersList: any[]) => {
  try {
    const response = await axios.post(
      `${apiUrl}/api/chat/group`,
      {
        name: groupName,
        users: JSON.stringify(usersList.map((user: any) => user._id)),
      },
      postAPIConfig
    );

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to create group");

    throw new Error("An unexpected error occurred : ", error);
  }
};

// PUT : Rename Group API
const renameGroupAPI = async (chatId: string, chatName: string) => {
  try {
    const response = await axios.put(
      `${apiUrl}/api/chat/rename`,
      {
        chatId: chatId,
        chatName: chatName,
      },
      postAPIConfig
    );

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to rename group");

    throw new Error("An unexpected error occurred : ", error);
  }
};

// PUT : Add User in Group API
const addUserInGroupAPI = async (chatId: string, userId: string) => {
  try {
    const response = await axios.put(
      `${apiUrl}/api/chat/group-add`,
      {
        chatId: chatId,
        userId: userId,
      },
      postAPIConfig
    );

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to add user in group");

    throw new Error("An unexpected error occurred : ", error);
  }
};

// PUT : Remove User from Group API
const removeUserFromGroupAPI = async (chatId: string, userId: string) => {
  try {
    const response = await axios.put(
      `${apiUrl}/api/chat/group-remove`,
      {
        chatId: chatId,
        userId: userId,
      },
      postAPIConfig
    );

    return response.data;
  } catch (error: any) {
    // Error Notification
    errorNotification("Error", "Failed to remove user from group");

    throw new Error("An unexpected error occurred : ", error);
  }
};

export {
  accessChatAPI,
  getAllChatsAPI,
  createGroupAPI,
  renameGroupAPI,
  addUserInGroupAPI,
  removeUserFromGroupAPI,
};
