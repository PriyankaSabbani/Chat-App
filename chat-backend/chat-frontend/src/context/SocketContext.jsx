import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./Authprovider";
import io from "socket.io-client";
import useConversation from "../zustand/useConversation";

const socketContext = createContext();

// Hook
export const useSocketContext = () => {
  return useContext(socketContext);
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [authUser] = useAuth();

  useEffect(() => {
    if (!authUser) return;

    const socket = io("https://chat-app-2-ge17.onrender.com", {
      query: {
        userId: authUser.user._id,
      },
    });

    setSocket(socket);

    // Online users
    socket.on("getOnlineUsers", (users) => {
      setOnlineUsers(users);
    });

    // HANDLE INCOMING MESSAGES PROPERLY
    socket.on("newMessage", (newMessage) => {
      const { selectedConversation, setMessage } =
        useConversation.getState();
      if (
        selectedConversation &&
        (newMessage.senderId === selectedConversation._id ||
          newMessage.receiverId === selectedConversation._id)
      ) {
        setMessage((prev) => [...prev, newMessage]);
      }
    });

    return () => {
      socket.close();
      setSocket(null);
    };
  }, [authUser]);

  return (
    <socketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </socketContext.Provider>
  );
};
