import Message from "./Message";
import useGetMessage from "../../context/useGetMessage";
import Loading from "../../components/Loading";
import { useEffect, useRef } from "react";
import useGetSocketMessage from "../../context/useGetSocketMessage";
import useConversation from "../../zustand/useConversation";

function Messages() {
  const { loading, messages } = useGetMessage();
  const { selectedConversation } = useConversation();

  // 🔹 socket ONLY listens, does NOT decide rendering
  useGetSocketMessage();

  const bottomRef = useRef(null);

  // ✅ Auto-scroll when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages?.length]);

  // 🛑 HARD GUARDS — PREVENT BLANK SCREEN
  if (!selectedConversation) return null;
  if (loading) return <Loading />;
  if (!Array.isArray(messages)) return null;

  return (
    <div
      className="flex-1 overflow-y-auto px-4"
      style={{ minHeight: "calc(92vh - 8vh)" }}
    >
      {messages.length === 0 && (
        <p className="text-center mt-[20%] text-gray-400">
          Say Hi to start a conversation
        </p>
      )}

      {messages
        .filter(msg => msg && msg._id)
        .map(message => (
          <Message key={message._id} message={message} />
        ))}

      {/* scroll anchor */}
      <div ref={bottomRef} />
    </div>
  );
}

export default Messages;
