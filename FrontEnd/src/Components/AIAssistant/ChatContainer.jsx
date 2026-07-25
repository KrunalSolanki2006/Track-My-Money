import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessages";
import TypingIndicator from "./TypingIndicator";
import SuggestedPrompts from "./SuggestedPrompts";

const ChatContainer = ({
  messages = [],
  isTyping = false,
  onSelectPrompt = () => {},
}) => {
  const bottomRef = useRef(null);

  // Auto Scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  const hasMessages = messages?.length > 1;

  return (
    <div className="flex-1 overflow-y-auto px-5 py-6">
      {!hasMessages ? (
        <div className="h-full flex flex-col justify-center">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              AI Financial Assistant
            </h1>

            <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
              Ask me anything about your expenses, budgets, savings or financial
              insights.
            </p>
          </div>

          <SuggestedPrompts onSelectPrompt={onSelectPrompt} />
        </div>
      ) : (
        <>
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              role={msg.role}
              message={msg.content}
              time={msg.time}
            />
          ))}

          {isTyping && <TypingIndicator />}

          <div ref={bottomRef} />
        </>
      )}
    </div>
  );
};

export default ChatContainer;
