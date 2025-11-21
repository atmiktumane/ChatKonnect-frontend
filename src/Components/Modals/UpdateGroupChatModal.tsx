import { Avatar, Badge, Button, Modal, TextInput } from "@mantine/core";
import { useState } from "react";
import { ImCross } from "react-icons/im";
import { getLocalStorageItem } from "../../Utils/LocalStorage";
import {
  addUserInGroupAPI,
  getAllChatsAPI,
  removeUserFromGroupAPI,
  renameGroupAPI,
} from "../../Services/ChatService";
import { useDispatch } from "react-redux";
import {
  setAllChats,
  setSelectedChat,
} from "../../ReduxStore/Slices/chatSlice";
import { getAllUsersAPI } from "../../Services/UserService";
import { SmallLoader } from "../SmallLoader";
import { errorNotification } from "../../Utils/NotificationService";

export const UpdateGroupChatModal = ({ open, onClose, selectedChat }: any) => {
  const [groupName, setGroupName] = useState<string>("");

  const [searchUsers, setSearchUsers] = useState<string>("");

  const [searchResult, setSearchResult] = useState([]);

  const [smallLoading, setSmallLoading] = useState<boolean>(false);

  const loggedInUser = getLocalStorageItem("user");

  const dispatch = useDispatch();

  console.log("selectedChat: ", selectedChat);

  //   Close Modal Function
  const closeModalFunction = () => {
    // Reset all states
    setGroupName("");
    setSearchUsers("");
    setSearchResult([]);

    // Close Modal
    onClose();
  };

  //   handle Rename function : to rename Group name
  const handleRenameGroup = async () => {
    if (!groupName) return;

    // Show Small Loader
    setSmallLoading(true);

    try {
      const response = await renameGroupAPI(selectedChat._id, groupName); // Rename Group API

      dispatch(setSelectedChat(response)); // Redux : update selectedChat state

      const fetchChats = await getAllChatsAPI(); // Fetch All Chats API
      dispatch(setAllChats(fetchChats)); // Redux : update allChats state

      setGroupName(""); // Reset groupName state

      closeModalFunction();
    } catch (error) {
      console.error(error);
    } finally {
      setSmallLoading(false); // Hide Small Loader
    }
  };

  //   HandleSearch : search for users
  const handleSearch = async (query: string) => {
    setSearchUsers(query);

    if (!query) {
      return;
    }

    try {
      setSmallLoading(true); // Show Small Loader

      const response = await getAllUsersAPI(query);

      setSearchResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setSmallLoading(false); // Hide Small Loader
    }
  };

  //   Handle Add new Users in Group
  const handleAddUser = async (userToAdd: any) => {
    if (selectedChat.users.find((u: any) => u._id === userToAdd._id)) {
      errorNotification("Warning", "User already in Group");
      return;
    }

    // Validation : Only Admins can add users in group
    if (selectedChat.groupAdmin._id !== loggedInUser.id) {
      errorNotification("Error", "Only admins can add someone!");
      return;
    }

    try {
      // Show Loader
      setSmallLoading(true);

      // Add User in Group API Call
      const userAddedResponse = await addUserInGroupAPI(
        selectedChat._id,
        userToAdd._id
      );

      dispatch(setSelectedChat(userAddedResponse)); // Redux : update selectedChat state after adding new user to group

      const fetchChats = await getAllChatsAPI(); // Fetch All Chats API
      dispatch(setAllChats(fetchChats)); // Redux : update allChats state
    } catch (error) {
      console.error(error);
    } finally {
      // Hide Loader
      setSmallLoading(false);
    }
  };

  const handleRemove = async (userToRemove: any) => {
    // Validation : Only Admins can remove users from group
    if (
      selectedChat.groupAdmin._id !== loggedInUser.id &&
      userToRemove._id !== loggedInUser.id
    ) {
      errorNotification("Error", "Only admins can remove someone!");
      return;
    }

    // non admin -> removing self or someone
    // admin -> removing self or someone

    try {
      // Show Loader
      setSmallLoading(true);

      // Remove User from Group API Call
      const userAddedResponse = await removeUserFromGroupAPI(
        selectedChat._id,
        userToRemove._id
      );

      //   If loggedInUser removes itself and leaves group
      if (userToRemove._id === loggedInUser._id) {
        dispatch(setSelectedChat({}));
        closeModalFunction();
      } else {
        dispatch(setSelectedChat(userAddedResponse)); // Redux : update selectedChat state after removing user from group
      }

      const fetchChats = await getAllChatsAPI(); // Fetch All Chats API
      dispatch(setAllChats(fetchChats)); // Redux : update allChats state
    } catch (error) {
      console.error(error);
    } finally {
      // Hide Loader
      setSmallLoading(false);
    }
  };

  return (
    <>
      <Modal
        opened={open}
        onClose={onClose}
        title={
          <span className="font-semibold uppercase">
            {selectedChat.chatName}
          </span>
        }
        centered
      >
        {/* Modal Content */}
        <div className="flex flex-col items-center gap-2 font-medium p-3 rounded-md">
          {/* Row 1 - Show group Users */}
          <div className="w-full block space-x-3 space-y-1">
            {selectedChat?.users
              ?.filter((u: any) => u._id !== loggedInUser.id)
              ?.map((user: any) => (
                <Badge
                  key={user._id}
                  color="#065f46"
                  rightSection={
                    <ImCross
                      className="hover:text-red-400 cursor-pointer"
                      onClick={() => handleRemove(user)}
                    />
                  }
                  size="md"
                  radius="md"
                >
                  {user.name}
                </Badge>
              ))}
          </div>

          {/* Row 2 - Group Name (Edit) */}
          <div className="w-full justify-between mt-4 flex items-center gap-3">
            <TextInput
              className="w-3/5 md:w-3/4"
              placeholder="Update Group Name"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />
            <Button
              classNames={{
                root: "!bg-emerald-800 hover:!bg-emerald-900",
              }}
              onClick={handleRenameGroup}
            >
              Update
            </Button>
          </div>

          {/* Row 3 - Add User to Group */}
          <TextInput
            size="sm"
            radius="sm"
            className="mt-2 w-full"
            placeholder="Add Users to Group"
            value={searchUsers}
            onChange={(e) => handleSearch(e.target.value)}
          />

          {/* Small Loader */}
          {smallLoading && <SmallLoader />}

          {/* Row 4 - Search Result : Users */}
          {!smallLoading &&
            searchResult?.slice(0, 4).map((item: any) => (
              <div
                key={item._id}
                className="w-3/4 flex items-center gap-3 px-4 py-2 bg-slate-200 hover:bg-emerald-800 hover:text-white rounded-sm text-sm cursor-pointer"
                onClick={() => handleAddUser(item)}
              >
                {/* Image */}
                <Avatar />

                <div className="text-start">
                  <p>{item.name}</p>
                  <p className="font-semibold">
                    Email : <span className="font-medium">{item.email}</span>
                  </p>
                </div>
              </div>
            ))}

          {/* Row 5 - Button (Leave Group) */}
          <Button
            variant="filled"
            classNames={{
              root: "!bg-red-700 hover:!bg-red-800",
            }}
            className="place-self-end"
            onClick={() => handleRemove(loggedInUser)}
          >
            Leave Group
          </Button>
        </div>
      </Modal>
    </>
  );
};
