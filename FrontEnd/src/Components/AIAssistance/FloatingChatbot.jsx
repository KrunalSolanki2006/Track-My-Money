import { useState, useEffect, useRef } from "react";
import { Bot, X, Send } from "lucide-react";

import { sendMessage as sendAIMessage } from "../../Services/AIService/aiService";

import ChatMessage from "./ChatMessage";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);
  const busyRef = useRef(false);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Send message
  async function handleSend(e) {
    e.preventDefault();

    const message = input.trim();

    if (!message || busyRef.current) return;

    busyRef.current = true;
    setInput("");
    setLoading(true);

    setMessages((prev) => [...prev, { role: "user", content: message }]);

    try {
      const data = await sendAIMessage(message);

      if (!data.success) {
        throw new Error(data.message || "Unable to generate response.");
      }

      const reply = data.response ?? data.data?.message;

      if (typeof reply !== "string" || !reply.trim()) {
        throw new Error("AI returned an empty response.");
      }

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: error.message || "Something went wrong.",
        },
      ]);
    } finally {
      busyRef.current = false;
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[9999]">
      <style>{`
        /* Chat window animation */
        @keyframes chatOpen {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .chat-window {
          animation: chatOpen 0.3s ease-out both;
          transform-origin: bottom right;
        }

        /* Bot floating animation */
        @keyframes botFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        .bot-float {
          animation: botFloat 2.5s ease-in-out infinite;
        }

        /* Bot glow animation */
        @keyframes botGlow {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(177,177,177,0.15);
          }
          50% {
            box-shadow: 0 0 0 7px rgba(177,177,177,0.04);
          }
        }

        .bot-glow {
          animation: botGlow 2.5s ease-in-out infinite;
        }

        /* Floating button */
        @keyframes buttonPulse {
          0%, 100% {
            box-shadow: 0 4px 15px rgba(97,57,57,0.25);
          }
          50% {
            box-shadow: 0 4px 22px rgba(97,57,57,0.55);
          }
        }

        .chat-button {
          animation: buttonPulse 2.5s ease-in-out infinite;
          transition: transform 0.25s ease;
        }

        .chat-button:hover {
          transform: scale(1.08);
        }

        /* Message animation */
        @keyframes messageIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .message-animation {
          animation: messageIn 0.3s ease-out both;
        }

        /* Send button */
        .send-button {
          transition: transform 0.2s ease;
        }

        .send-button:hover:not(:disabled) {
          transform: scale(1.07);
        }

        .send-button:active:not(:disabled) {
          transform: scale(0.93);
        }

        /* Close icon */
        .close-icon {
          transition: transform 0.25s ease;
        }

        .close-icon:hover {
          transform: rotate(90deg);
        }

        /* Typing dots */
        @keyframes typing {
          0%, 60%, 100% {
            transform: translateY(0);
          }
          30% {
            transform: translateY(-5px);
          }
        }

        .typing-dot {
          animation: typing 1s ease-in-out infinite;
        }

        .typing-dot:nth-child(2) {
          animation-delay: 0.15s;
        }

        .typing-dot:nth-child(3) {
          animation-delay: 0.3s;
        }

        /* Reduced motion accessibility */
        @media (prefers-reduced-motion: reduce) {
          .chat-window,
          .bot-float,
          .bot-glow,
          .chat-button,
          .message-animation,
          .typing-dot {
            animation: none !important;
          }
        }
      `}</style>

      {/* CHAT WINDOW */}
      {isOpen && (
        <div
          className="
          chat-window
          absolute bottom-[72px] right-0
          flex flex-col overflow-hidden
          w-[min(400px,calc(100vw-25px))]
          h-[min(580px,calc(100dvh-100px))]
          rounded-2xl
          border border-[#6B4F4F]
          bg-[#1A1A1A]
          shadow-xl
        "
        >
          {/* HEADER */}
          <div
            className="
            flex items-center justify-between
            bg-[#6B4F4F]
            px-4 py-4
          "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                bot-glow
                flex h-10 w-10
                items-center justify-center
                rounded-full
                bg-[#836565]
                text-[#FFFFFF]
              "
              >
                <Bot size={24} className="bot-float" strokeWidth={1.8} />
              </div>

              <div>
                <h2
                  className="
                  text-base font-semibold
                  text-[#FFFFFF]
                "
                >
                  SmartSpend AI
                </h2>

                <p className="text-xs text-[#FFFFFF]">
                  Your financial assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="text-[#FFFFFF]"
            >
              <X size={23} className="close-icon" />
            </button>
          </div>

          {/* CHAT BODY */}
          <div
            className="
            flex-1 overflow-y-auto
            space-y-4
            bg-[#1A1A1A]
            p-4
          "
          >
            {/* CHAT MESSAGES */}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`
      message-animation
      flex
      ${msg.role === "user" ? "justify-end" : "justify-start"}
    `}
              >
                <div
                  className={`
      max-w-[90%]
      min-w-0
      rounded-xl
      px-4 py-3
      ${
        msg.role === "user"
          ? "rounded-br-sm bg-[#674646] text-white"
          : "rounded-bl-sm border border-[#6B4F4F] bg-[#262626] text-white"
      }
    `}
                >
                  {msg.role === "assistant" ? (
                    <ChatMessage content={msg.content} />
                  ) : (
                    <p
                      className="
          whitespace-pre-wrap
          break-words
          text-sm
          leading-6
        "
                    >
                      {msg.content}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* TYPING INDICATOR */}
            {loading && (
              <div
                className="
                message-animation
                flex items-center gap-2
                w-fit
                rounded-xl
                border border-[#6B4F4F]
                bg-[#262626]
                px-4 py-3
              "
              >
                <span className="text-xs text-[#b1b1b1]">Thinking</span>

                <div className="flex items-center gap-1">
                  <span
                    className="
                    typing-dot
                    h-1.5 w-1.5
                    rounded-full
                    bg-[#836565]
                  "
                  />

                  <span
                    className="
                    typing-dot
                    h-1.5 w-1.5
                    rounded-full
                    bg-[#836565]
                  "
                  />

                  <span
                    className="
                    typing-dot
                    h-1.5 w-1.5
                    rounded-full
                    bg-[#836565]
                  "
                  />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* INPUT AREA */}
          <div
            className="
            border-t border-[#6B4F4F]
            bg-[#1A1A1A]
            p-3
          "
          >
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your expenses..."
                maxLength={500}
                className="
                  h-12 min-w-0 flex-1
                  rounded-xl
                  border border-[#6B4F4F]
                  bg-[#262626]
                  px-3
                  text-sm
                  text-[#FFFFFF]
                  outline-none
                  placeholder:text-[#b1b1b1]
                  focus:border-[#836565]
                  transition-colors
                "
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="
                  send-button
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-xl
                  bg-[#613939]
                  text-[#FFFFFF]
                  disabled:opacity-50
                "
              >
                <Send size={19} />
              </button>
            </form>

            <p
              className="
              mt-2
              text-center
              text-[10px]
              text-[#b1b1b1]
            "
            >
              Financial suggestions are informational.
            </p>
          </div>
        </div>
      )}

      {/* FLOATING CHATBOT BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle chatbot"
        className="
          chat-button
          flex h-14 w-14
          items-center justify-center
          rounded-full
          bg-[#613939]
          text-[#FFFFFF]
          shadow-lg
        "
      >
        {isOpen ? (
          <X size={25} className="close-icon" />
        ) : (
          <Bot size={27} className="bot-float" strokeWidth={1.8} />
        )}
      </button>
    </div>
  );
}
