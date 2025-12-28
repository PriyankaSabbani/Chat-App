import { IoSend } from "react-icons/io5";
import useSendMessage from "../../context/useSendMessage";
import { useState } from "react";
import useConversation from "../../zustand/useConversation";

function Typesend() {
  const [message, setMessage] = useState("");
  const { sendMessage, loading } = useSendMessage();
  const { selectedConversation } = useConversation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    //  SAFETY GUARDS
    if (!message.trim()) return;
    if (!selectedConversation?._id) return;

    await sendMessage(message);
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center gap-2 h-[8vh] bg-gray-800 px-4">
        <input
          type="text"
          placeholder="Type here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 border border-gray-700 rounded-xl outline-none px-4 py-3 bg-gray-900 text-white"
        />

        <button type="submit" disabled={loading}>
          <IoSend className="text-3xl" />
        </button>
      </div>
    </form>
  );
}

export default Typesend;
