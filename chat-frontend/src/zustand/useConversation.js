import { create } from "zustand";

const useConversation = create((set) => ({
  selectedConversation: JSON.parse(
    localStorage.getItem("selectedConversation")
  ) || null,

  messages: [],

  setSelectedConversation: (conversation) => {
    localStorage.setItem(
      "selectedConversation",
      JSON.stringify(conversation)
    );
    set({ selectedConversation: conversation });
  },

  setMessage: (messages) => set({ messages }),
}));

export default useConversation;
