import { useEffect, useRef } from "react";
import WelcomeMessage from "./WelcomeMessage";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";
import { AnimatePresence } from "framer-motion";

const ChatMessages = ({
  messages = [],
  isTyping = false,
  onSelectPrompt,
}) => {
  const bottomRef = useRef(null);

  /* Auto-scroll on every update — smooth always */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div
      className="flex-1 overflow-y-auto px-4 sm:px-6 py-6"
      style={{ background: "#0f0f0f" }}
    >
      {messages.length === 0 ? (
        /* Welcome screen */
        <WelcomeMessage onSelectPrompt={onSelectPrompt} />
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                role={msg.role}
                message={msg.content}
                time={msg.time}
                action={msg.action}
                payload={msg.payload}
                isStreaming={msg.isStreaming ?? false}
              />
            ))}
          </AnimatePresence>

          {/* Typing indicator while awaiting API */}
          <AnimatePresence>
            {isTyping && <TypingIndicator key="typing" />}
          </AnimatePresence>

          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
};

export default ChatMessages;
