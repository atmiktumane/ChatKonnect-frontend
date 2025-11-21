import { Button, Menu, Tooltip } from "@mantine/core";
import { BsBellFill } from "react-icons/bs";
import { FaRegUserCircle } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { ProfileModal } from "../Components/Modals/ProfileModal";
import { useState } from "react";
import {
  clearAllLocalStorageItems,
  getLocalStorageItem,
} from "../Utils/LocalStorage";
import { useNavigate } from "react-router-dom";
import { SearchUserDrawer } from "../Components/SearchUserDrawer";
import { MyChats } from "../Components/MyChats";
import { ChatDetails } from "../Components/ChatDetails";
import { GroupChatModal } from "../Components/Modals/GroupChatModal";

export const ChatPage = () => {
  // State to manage : Profile Modal
  const [openProfileModal, setOpenProfileModal] = useState<boolean>(false);

  // State to manage : Search User Drawer
  const [openSearchDrawer, setOpenSearchDrawer] = useState<boolean>(false);

  // State to manage : Group Chat Modal
  const [groupChatModal, setGroupChatModal] = useState<boolean>(false);

  const navigate = useNavigate();

  const loggedInUser = getLocalStorageItem("user");

  return (
    <>
      <div className="w-full h-screen bg-emerald-900 space-y-4">
        {/* Navbar */}
        <div className="h-14 bg-white px-10 py-2 flex items-center justify-between">
          {/* Col 1 - Search Button */}
          <Tooltip
            arrowOffset={10}
            arrowSize={4}
            withArrow
            // color="white"
            label="Click to Search Users"
          >
            <Button
              classNames={{
                root: "!bg-emerald-800 hover:!bg-emerald-900",
              }}
              leftSection={<IoSearch />}
              onClick={() => setOpenSearchDrawer(true)}
            >
              Search User
            </Button>
          </Tooltip>

          {/* Col 2 - App Name */}
          <p className="text-3xl font-bold bg-gradient-to-r from-emerald-900 to-emerald-500 bg-clip-text text-transparent">
            Chat Konnect
          </p>

          {/* Col 3 - Profile */}
          <div className="flex items-center gap-4">
            <BsBellFill />

            {/* Profile Menu */}
            <Menu shadow="md" width={200}>
              <Menu.Target>
                <div className="bg-slate-300 flex items-center gap-2 p-2 rounded-full cursor-pointer">
                  <FaRegUserCircle />
                  <IoIosArrowDown />
                </div>
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Item
                  color="#065f46"
                  onClick={() => setOpenProfileModal(true)}
                >
                  My Profile
                </Menu.Item>
                <Menu.Item
                  color="red"
                  onClick={() => {
                    clearAllLocalStorageItems(); // clear local storage
                    navigate("/"); // navigate to login page
                  }}
                >
                  Logout
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </div>
        </div>

        {/* Chat Content */}
        <div className="h-[90%] flex items-start gap-5 px-4">
          {/* left - My Chats */}
          <MyChats setGroupChatModal={setGroupChatModal} />

          {/* right - Chat Details */}
          <ChatDetails />
        </div>
      </div>

      {/* Profile Modal */}
      <ProfileModal
        open={openProfileModal}
        onClose={() => setOpenProfileModal(false)}
        name={loggedInUser.name}
        email={loggedInUser.email}
      />

      {/* Search User Drawer */}
      <SearchUserDrawer
        open={openSearchDrawer}
        onClose={() => setOpenSearchDrawer(false)}
      />

      {/* Group Chat Modal */}
      <GroupChatModal
        open={groupChatModal}
        onClose={() => setGroupChatModal(false)}
      />
    </>
  );
};
