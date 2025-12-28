import React from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import { CiMenuFries } from "react-icons/ci";

function Chatuser() {
  const { selectedConversation } = useConversation();
  const { onlineUsers } = useSocketContext();

  // Safety check
  if (!selectedConversation) return null;

  // Correct online check
  const isOnline =
    Array.isArray(onlineUsers) &&
    onlineUsers.includes(String(selectedConversation._id));

  return (

    <div className="relative flex items-center h-[8%] justify-center gap-4 bg-slate-800 hover:bg-slate-700 duration-300 rounded-md">
      <label
        htmlFor="my-drawer-2"
        className="btn btn-ghost drawer-button lg:hidden absolute left-5"
      >
        <CiMenuFries className="text-white text-xl" />
      </label>

    <div className="flex space-x-3 items-center justify-center h-[8vh] bg-gray-800 hover:bg-gray-700 duration-300">
      
      {/* Avatar */}
      <div className="relative">
        <img
          src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
          className="w-14 h-14 rounded-full"
        />

        {/* Green dot ONLY if online */}
        {isOnline && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800" />
        )}
      </div>

      {/* User Info */}
      <div>
        <h1 className="text-lg font-semibold">
          {selectedConversation.fullname}
        </h1>
        <span className="text-sm text-gray-400">
          {isOnline ? "Online" : "Offline"}
        </span>
      </div>
    </div>
    </div>
  );
}

export default Chatuser;
