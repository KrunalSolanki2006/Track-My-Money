import { Bot, User } from "lucide-react";
import { motion } from "framer-motion";

const ChatMessage = ({
  role,
  message,
  time,
}) => {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center border border-[#303030]">
          <Bot size={18} className="text-[#836565]" />
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={`max-w-[75%] rounded-2xl px-5 py-4 ${
          isUser
            ? "bg-[#836565] text-white rounded-br-md"
            : "bg-[#232323] text-gray-200 border border-[#303030] rounded-bl-md"
        }`}
      >
        <p className="text-[15px] leading-7 whitespace-pre-wrap break-words">
          {message}
        </p>

        {time && (
          <p
            className={`mt-2 text-xs ${
              isUser
                ? "text-gray-200"
                : "text-gray-500"
            }`}
          >
            {time}
          </p>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#836565] flex items-center justify-center">
          <User size={18} className="text-white" />
        </div>
      )}
    </motion.div>
  );
};

export default ChatMessage;