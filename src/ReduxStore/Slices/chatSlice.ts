import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface chatState {
  selectedChat: {};
  allChats: any[];
}

const initialState: chatState = {
  selectedChat: {},
  allChats: [],
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setSelectedChat: (state, action: PayloadAction<{}>) => {
      state.selectedChat = action.payload;
    },

    setAllChats: (state, action: PayloadAction<any[]>) => {
      state.allChats = action.payload;
    },
  },
});

export const { setSelectedChat, setAllChats } = chatSlice.actions;
export default chatSlice.reducer;
