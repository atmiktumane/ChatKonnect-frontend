import { configureStore } from "@reduxjs/toolkit";
import loadingReducer from "./Slices/loadingSlice";
import chatReducer from "./Slices/chatSlice";

export const store = configureStore({
  reducer: {
    loading: loadingReducer,
    chat: chatReducer,
  },
});
