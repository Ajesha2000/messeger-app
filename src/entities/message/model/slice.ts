import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Message } from "./types";

const initialState: Message[] = [];

const messageSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      state.push(action.payload);
    },
    removeMessage: (state, action: PayloadAction<string>) => {
      return state.filter((msg) => msg.id !== action.payload);
    },
  },
});

export const { addMessage, removeMessage } = messageSlice.actions;
export const messagesReducer = messageSlice.reducer;
export const messagesSelector = createSelector((state)=>)
