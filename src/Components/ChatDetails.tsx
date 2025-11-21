import { MdArrowBack } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedChat } from "../ReduxStore/Slices/chatSlice";
import { AiOutlineEye } from "react-icons/ai";
import { useState } from "react";
import { ProfileModal } from "./Modals/ProfileModal";
import { getSenderDetailsFunction } from "../Utils/HelperFunctions";
import { getLocalStorageItem } from "../Utils/LocalStorage";
import { UpdateGroupChatModal } from "./Modals/UpdateGroupChatModal";

export const ChatDetails = () => {
  // State to manage : Profile Modal
  const [openProfileModal, setOpenProfileModal] = useState<boolean>(false);

  // State to manage : Update Group Chat Modal
  const [openGroupUpdateModal, setOpenGroupUpdateModal] =
    useState<boolean>(false);

  // Redux - fetch selectedChat state
  const selectedChat = useSelector((state: any) => state.chat.selectedChat);

  const dispatch = useDispatch();

  const loggedInUser = getLocalStorageItem("user");

  const senderUser =
    Object.keys(selectedChat).length > 0
      ? getSenderDetailsFunction(loggedInUser, selectedChat?.users)
      : "";

  // console.log("senderUser: ", senderUser);

  return (
    <>
      <div
        className={`w-full md:w-3/5 h-[98%] ${
          Object.keys(selectedChat).length == 0 ? "hidden md:block" : "block" // mobile view : if chat not selected then hide ChatDetails
        } bg-slate-100 px-6 py-4 rounded-sm space-y-5 `}
      >
        {/* Top Header : Chat Name + Eye icon   */}
        <div className="flex items-center justify-between">
          {/* Col 1 : Back Icon - show only in mobile view */}
          <div
            className="block md:hidden p-2.5 bg-emerald-800 hover:bg-emerald-900 rounded-lg text-white cursor-pointer"
            onClick={() => dispatch(setSelectedChat({}))}
          >
            <MdArrowBack />
          </div>

          {/* Col 2 : Chat Name */}
          <p className="font-semibold uppercase tracking-wide">
            {!selectedChat.isGroupChat
              ? senderUser.name
              : selectedChat.chatName}
          </p>

          {/* Col 3 : Eye Icon - (UserProfile view) -> show only in Non-Group chat */}
          <div
            className={`${
              !selectedChat.isGroupChat && Object.keys(selectedChat).length > 0
                ? "block"
                : "hidden"
            } p-2.5 bg-emerald-800 hover:bg-emerald-900 rounded-lg text-white cursor-pointer`}
            onClick={() => setOpenProfileModal(true)}
          >
            <AiOutlineEye />
          </div>

          {/* Col 4 : Eye Icon - (Group Update view) -> show only in Group chat */}
          <div
            className={`${
              selectedChat.isGroupChat ? "block" : "hidden"
            } p-2.5 bg-emerald-800 hover:bg-emerald-900 rounded-lg text-white cursor-pointer`}
            onClick={() => setOpenGroupUpdateModal(true)}
          >
            <AiOutlineEye />
          </div>
        </div>

        {/* ChatBox */}
        <div className="h-[90%] p-5 bg-slate-200 rounded-sm overflow-y-auto">
          {Object.keys(selectedChat).length == 0 ? (
            <p className="mt-10 text-emerald-700 text-center">
              Click on user to start chatting
            </p>
          ) : (
            ""
          )}
        </div>
      </div>

      {/* Profile Modal */}
      <ProfileModal
        open={openProfileModal}
        onClose={() => setOpenProfileModal(false)}
        name={senderUser.name}
        email={senderUser.email}
      />

      {/* Update Group Chat Modal */}
      <UpdateGroupChatModal
        open={openGroupUpdateModal}
        onClose={() => setOpenGroupUpdateModal(false)}
        selectedChat={selectedChat}
      />
    </>
  );
};
