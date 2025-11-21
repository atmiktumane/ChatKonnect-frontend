import { Avatar, Badge, Button, Modal, TextInput } from "@mantine/core";
import { useState } from "react";
import { getAllUsersAPI } from "../../Services/UserService";
import { SmallLoader } from "../SmallLoader";
import {
  errorNotification,
  successNotification,
} from "../../Utils/NotificationService";
import { ImCross } from "react-icons/im";
import { createGroupAPI } from "../../Services/ChatService";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../../ReduxStore/Slices/loadingSlice";
import { setAllChats } from "../../ReduxStore/Slices/chatSlice";
import { Loader } from "../Loader";

export const GroupChatModal = ({ open, onClose }: any) => {
  // GroupChatName
  const [groupChatName, setGroupChatName] = useState<string>("");

  // SelectedUsers
  const [selectedGroupUsers, setSelectedGroupUsers] = useState<any[]>([]);

  // search
  const [search, setSearch] = useState("");

  // searchResult
  const [searchResult, setSearchResult] = useState([]);

  // loading
  const [smallLoader, setSmallLoader] = useState<boolean>(false);

  // Redux : fetch loader state
  const isLoading = useSelector((state: any) => state.loading.isLoading);

  //   Redux : fetch allChats state
  const allChats = useSelector((state: any) => state.chat.allChats);

  const dispatch = useDispatch();

  //   HandleSearch : search for users
  const handleSearch = async (query: string) => {
    setSearch(query);

    if (!query) {
      return;
    }

    try {
      setSmallLoader(true); // Show Small Loader

      const response = await getAllUsersAPI(query);

      //   console.log("Response : ", response);

      setSearchResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setSmallLoader(false); // Hide Small Loader
    }
  };

  //   Handle Selected Group Users
  const handleGroupUsers = (userToAdd: any) => {
    if (selectedGroupUsers.includes(userToAdd)) {
      errorNotification("Warning", "User already added");

      return;
    }

    setSelectedGroupUsers([...selectedGroupUsers, userToAdd]);
  };

  //   Handle Submit : create new Group
  const handleSubmit = async () => {
    if (!groupChatName || !selectedGroupUsers) {
      errorNotification("Warning", "Please fill all the fields");
      return;
    }

    // Show Loader : Redux - set loader state to true
    dispatch(setLoading(true));

    try {
      const response = await createGroupAPI(groupChatName, selectedGroupUsers);
      //   console.log("create group response: ", response);

      //   redux : setAllChats -> append the response at top
      dispatch(setAllChats([response, ...allChats]));

      onClose();

      successNotification("Success", "New Group Chat Created");
    } catch (error) {
      console.error(error);
    } finally {
      // Hide Loader : Redux - set loader state to false
      dispatch(setLoading(false));
    }
  };

  return (
    <>
      <Modal opened={open} onClose={onClose} title="Create Group Chat" centered>
        {/* Modal content */}
        <div className="flex flex-col items-center gap-2 font-medium p-3">
          <TextInput
            size="sm"
            radius="sm"
            className="w-full"
            placeholder="Group Name"
            onChange={(e) => setGroupChatName(e.target.value)}
          />

          <TextInput
            size="sm"
            radius="sm"
            className="w-full"
            placeholder="Add Users eg: Raj, Rohan"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />

          {/* Small Loader */}
          {smallLoader && <SmallLoader />}

          {/* Render selected group Users */}
          <div className="grid grid-cols-4 gap-3">
            {selectedGroupUsers.map((user: any) => (
              <Badge
                key={user._id}
                color="#065f46"
                rightSection={
                  <ImCross
                    className="hover:text-red-400 cursor-pointer"
                    onClick={() => {
                      // Unselect group user
                      setSelectedGroupUsers(
                        selectedGroupUsers.filter((sel) => sel._id !== user._id)
                      );
                    }}
                  />
                }
                size="md"
                radius="lg"
              >
                {user.name}
              </Badge>
            ))}
          </div>

          {/* Search Result : Users */}
          {!smallLoader &&
            searchResult?.slice(0, 4).map((item: any) => (
              <div
                key={item._id}
                className="w-3/4 flex items-center gap-3 px-4 py-2 bg-slate-200 hover:bg-emerald-800 hover:text-white rounded-sm text-sm cursor-pointer"
                onClick={() => handleGroupUsers(item)}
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

          {/* Create Group Button */}
          <Button
            variant="filled"
            classNames={{
              root: "!bg-emerald-800 hover:!bg-emerald-900",
            }}
            className="place-self-end"
            onClick={handleSubmit}
          >
            Create Group
          </Button>
        </div>
      </Modal>

      <Loader isLoading={isLoading} />
    </>
  );
};
