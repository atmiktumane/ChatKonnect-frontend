import { useDispatch, useSelector } from "react-redux";
import { getAllChatsAPI } from "../Services/ChatService";
import { setAllChats, setSelectedChat } from "../ReduxStore/Slices/chatSlice";
import { useEffect } from "react";
import { Button } from "@mantine/core";
import { HiPlus } from "react-icons/hi";
import { getLocalStorageItem } from "../Utils/LocalStorage";
import { getSenderDetailsFunction } from "../Utils/HelperFunctions";

type setGroupModalProp = {
  setGroupChatModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export const MyChats = ({ setGroupChatModal }: setGroupModalProp) => {
  const dispatch = useDispatch();

  const loggedInUser = getLocalStorageItem("user");

  //   Fetch "allChats" state from Redux store
  const allChats = useSelector((state: any) => state.chat.allChats);

  //   Fetch "selectedChat" state from Redux store
  const selectedChat = useSelector((state: any) => state.chat.selectedChat);

  // console.log("allChats: ", allChats);
  // console.log("selectedChat: ", selectedChat);

  // Function : Fetch ALL Chats API call
  const fetchAllChats = async () => {
    try {
      const response = await getAllChatsAPI();

      //   console.log("Fetch All chats response : ", response);

      dispatch(setAllChats(response));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAllChats();
  }, []);

  return (
    <div
      className={`w-full md:w-2/5 h-[98%] ${
        Object.keys(selectedChat).length > 0 ? "hidden md:block" : "block" // mobile view : if chat not selected then hide ChatDetails
      } bg-slate-100 px-6 py-4 rounded-sm`}
    >
      {/* Row 1 - Heading */}
      <div className="flex items-center justify-between">
        <h5>My Chats</h5>
        <Button
          variant="filled"
          classNames={{
            root: "!bg-emerald-800 hover:!bg-emerald-900",
          }}
          rightSection={<HiPlus />}
          onClick={() => setGroupChatModal(true)}
        >
          New Group Chat
        </Button>
      </div>

      {/* Row 2 - Chat Lists */}
      <div className="mt-8 space-y-3 text-sm">
        {allChats.map((chat: any) => {
          return (
            <div
              key={chat._id}
              className={`p-3 ${
                selectedChat._id === chat._id
                  ? "bg-emerald-800 text-white"
                  : "bg-slate-200 text-black"
              } rounded-md cursor-pointer`}
              onClick={() => {
                dispatch(setSelectedChat(chat));
              }}
            >
              {/* Row 1 - Chat Name */}
              <p>
                {chat.isGroupChat
                  ? chat.chatName
                  : getSenderDetailsFunction(loggedInUser, chat.users).name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
