import React from "react";
import useConversation from "../../zustand/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";

function User({ user }) {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const { onlineUsers } = useSocketContext();

  const isSelected = selectedConversation?._id === user._id;
  const isOnline = onlineUsers.includes(String(user._id));

  return (
    <div
      onClick={() => setSelectedConversation(user)}
      className={`px-4 py-3 cursor-pointer flex items-center gap-4
        hover:bg-slate-700 duration-300
        ${isSelected ? "bg-slate-700" : ""}
      `}
    >
      {/* ✅ Avatar + Online Dot */}
      <div className="relative flex-shrink-0">
        <img
          src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
          className="w-12 h-12 rounded-full object-cover"
          alt="profile"
        />

        {isOnline && (
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900" />
        )}
      </div>

      {/* ✅ User Info (no compression) */}
      <div className="min-w-0">
        <h1 className="font-semibold truncate">{user.fullname}</h1>
        <p className="text-sm text-gray-400 truncate">{user.email}</p>
      </div>
    </div>
  );
}

export default User;
