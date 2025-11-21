import { Avatar, Button, Drawer, TextInput } from "@mantine/core";
import { useState } from "react";
import { SmallLoader } from "./SmallLoader";
import { getAllUsersAPI } from "../Services/UserService";
import { useDispatch, useSelector } from "react-redux";
import { setAllChats, setSelectedChat } from "../ReduxStore/Slices/chatSlice";
import { accessChatAPI } from "../Services/ChatService";

export const SearchUserDrawer = ({ open, onClose }: any) => {
  const [searchUser, setSearchUser] = useState<string>("");

  const [searchResult, setSearchResult] = useState([]);
  //   console.log("searchResult: ", searchResult);

  const [smallLoader, setSmallLoader] = useState<boolean>(false);

  //   Fetch "allChats" state from Redux store
  const allChats = useSelector((state: any) => state.chat.allChats);

  const dispatch = useDispatch();

  //   Handle Search function
  const handleSearch = async () => {
    try {
      // Show Chat loader
      setSmallLoader(true);

      // Fetch all users api call
      const response = await getAllUsersAPI(searchUser);

      // store response
      setSearchResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      // Hide Chat loader
      setSmallLoader(false);
    }
  };

  // Access Chat function
  const accessChat = async (userId: string) => {
    try {
      setSmallLoader(true);

      // Access Chat API
      const response = await accessChatAPI(userId);
      //   console.log(response);

      // Redux : setSelectedChat -> save api response
      dispatch(setSelectedChat(response));

      // if response.id does not present in {allChats} then append response
      if (!allChats.find((chat: any) => chat._id === response._id)) {
        dispatch(setAllChats([response, ...allChats]));
      }

      setSmallLoader(false); // Hide Small Loader

      onClose(); // Close SearchDrawer
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Drawer
      offset={8}
      size="xs"
      radius="md"
      opened={open}
      onClose={() => {
        onClose();
        setSearchUser("");
      }}
      title="Search Users"
    >
      {/* Drawer content */}
      <div className="space-y-8 text-center">
        {/* Row 1 - Search Bar */}
        <div className="mt-4 flex items-center gap-3">
          <TextInput
            className="w-2/3"
            placeholder="Search by name or email"
            onChange={(e) => setSearchUser(e.target.value)}
          />
          <Button
            classNames={{
              root: "!bg-emerald-800 hover:!bg-emerald-900",
            }}
            onClick={handleSearch}
            disabled={smallLoader}
          >
            Search
          </Button>
        </div>

        {/* Row 2 - Small Loader */}
        {smallLoader && (
          <div className="flex justify-center">
            <SmallLoader />
          </div>
        )}

        {/* Row 3 - Users List */}
        {!smallLoader && (
          <div className="max-h-140 overflow-y-auto space-y-3">
            {searchResult.length === 0 && <p>No results</p>}

            {searchResult.map((item: any) => {
              return (
                <div
                  key={item._id}
                  className="flex items-center gap-3 px-4 py-2 bg-slate-200 hover:bg-emerald-800 hover:text-white rounded-sm text-sm cursor-pointer"
                  onClick={() => accessChat(item._id)}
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
              );
            })}
          </div>
        )}
      </div>
    </Drawer>
  );
};
