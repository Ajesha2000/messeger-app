import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";

import messagesReducer from "@entities/message";
import chatsReducer from "@entities/chat/model/chatsSlice";
import userReducer from "@entities/user/model/userSlice";
import uiReducer from "@shared/model/uiSlice";

export const store = configureStore({
  reducer: {
    messages: messagesReducer,
    chats: chatsReducer,
    user: userReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: process.env.NODE_ENV !== "production",
});

console.log(" process.env.NODE_ENV ", process.env.NODE_ENV);
