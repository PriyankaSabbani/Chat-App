import axios from "axios";
import useConversation from "../zustand/useConversation";

const useSendMessage = () => {
  const { messages, setMessage, selectedConversation } = useConversation();

  const sendMessage = async (message) => {
    if (!selectedConversation?._id) return;

    try {
      const res = await axios.post(
        `/api/message/send/${selectedConversation._id}`,
        { message }
      );

      setMessage([...messages, res.data]); // sender sees message instantly

    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return { sendMessage };
};

export default useSendMessage;
