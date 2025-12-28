import { useEffect } from "react";
import useConversation from "../zustand/useConversation";
import { useSocketContext } from "./SocketContext";
import sound from "../assets/notification.mp3";

const useGetSocketMessage = () => {
  const { socket } = useSocketContext();
  const { selectedConversation, messages, setMessage } = useConversation();

  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (newMessage) => {
      const isCurrentChat =
        selectedConversation &&
        (newMessage.senderId === selectedConversation._id ||
          newMessage.receiverId === selectedConversation._id);

      if (isCurrentChat) {
        setMessage([...messages, newMessage]);
      }

      // play sound 
      const notification = new Audio(sound);
      notification.play();
    };

    socket.on("newMessage", handleNewMessage);

    return () => socket.off("newMessage", handleNewMessage);
  }, [socket, messages, selectedConversation, setMessage]);
};

export default useGetSocketMessage;
