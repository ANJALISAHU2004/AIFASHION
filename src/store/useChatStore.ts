import { create } from "zustand";
import { Chat, Message } from "../types/chat";

interface ChatState {
  chats: Chat[];
  activeChatId: string | number | null;

  setChats: (chats: Chat[]) => void;
  setActiveChat: (id: string | number) => void;

  sendMessage: (chatId: string | number, message: Message) => void;

  addChat: (chat: Chat) => void;
  addGroup: (group: Chat) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  chats: [],
  activeChatId: null,

  setChats: (chats) => set({ chats }),

  setActiveChat: (id) => set({ activeChatId: id }),

  sendMessage: (chatId, message) =>
    set((state) => ({
      chats: state.chats.map((chat) =>
        chat.id === chatId
          ? { ...chat, messages: [...chat.messages, message] }
          : chat
      ),
    })),

  addChat: (chat) =>
    set((state) => ({
      chats: [...state.chats, chat],
    })),

  addGroup: (group) =>
    set((state) => ({
      chats: [...state.chats, group],
    })),
}));