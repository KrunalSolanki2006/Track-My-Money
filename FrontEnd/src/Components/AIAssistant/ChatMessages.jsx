import { useEffect, useRef } from "react";
import WelcomeMessage from "./WelcomeMessage";
import ChatMessage from "./ChatMessages";
import TypingIndicator from "./TypingIndicator";

const ChatMessages = ({ messages = [], isTyping = false }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 bg-[#FFFFFF]  dark:bg-[#151515] ">
      {messages.length === 0 ? (
        <WelcomeMessage />
      ) : (
        <>
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                message={message.content}
                time={message.time}
              />
            ))}

            {isTyping && <TypingIndicator />}

            <div ref={bottomRef} />
          </div>
        </>
      )}
    </div>
  );
};

export default ChatMessages;
