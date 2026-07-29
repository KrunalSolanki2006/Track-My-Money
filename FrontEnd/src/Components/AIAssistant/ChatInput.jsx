import { useEffect, useRef } from "react";
import { SendHorizontal, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import VoiceButton from "./VoiceButton";

const ChatInput = ({
  input,
  setInput,
  onSend,
  isTyping = false,
  isListening = false,
  onVoiceClick,
}) => {
  const textareaRef = useRef(null);

  /* ── Auto-resize textarea ── */
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      Math.min(textareaRef.current.scrollHeight, 160) + "px";
  }, [input]);

  const handleSend = () => {
    const message = input.trim();
    if (!message || isTyping) return;
    onSend(message);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = !!input.trim() && !isTyping;

  return (
    <div
      className="flex-shrink-0 px-4 pt-3 pb-4"
      style={{
        background: "#111111",
        borderTop: "1px solid #1e1e1e",
      }}
    >
      {/* Input row */}
      <div
        className="flex items-end gap-2 rounded-2xl px-3 py-2 transition-all duration-200"
        style={{
          background: "#1a1a1a",
          border: `1px solid ${isListening ? "#836565" : canSend ? "#2e2e2e" : "#222"}`,
          boxShadow: isListening
            ? "0 0 0 2px rgba(131,101,101,0.18)"
            : "none",
        }}
      >
        {/* Textarea */}
        <textarea
          ref={textareaRef}
          rows={1}
          value={input}
          disabled={isTyping}
          placeholder={
            isListening
              ? "🎤 Listening... speak now"
              : "Ask anything about your finances..."
          }
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 resize-none bg-transparent outline-none text-sm leading-6 py-2 px-1"
          style={{
            color: "#e5e5e5",
            maxHeight: 160,
            caretColor: "#836565",
            fontFamily: "inherit",
          }}
        />

        <div className="flex items-end gap-2 pb-1">
          {/* Voice button */}
          <VoiceButton
            isListening={isListening}
            isTyping={isTyping}
            onClick={onVoiceClick}
          />

          {/* Send button */}
          <AnimatePresence mode="wait">
            <motion.button
              key={canSend ? "active" : "inactive"}
              onClick={handleSend}
              disabled={!canSend}
              initial={{ scale: 0.85, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              whileTap={canSend ? { scale: 0.88 } : {}}
              whileHover={canSend ? { scale: 1.06 } : {}}
              transition={{ duration: 0.15 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 flex-shrink-0"
              style={
                canSend
                  ? {
                      background:
                        "linear-gradient(135deg, #836565, #5e3f3f)",
                      boxShadow: "0 2px 12px rgba(131,101,101,0.4)",
                    }
                  : { background: "#1e1e1e", cursor: "not-allowed" }
              }
            >
              {isTyping ? (
                <Loader2
                  size={17}
                  className="animate-spin"
                  style={{ color: "#555" }}
                />
              ) : (
                <SendHorizontal
                  size={17}
                  style={{ color: canSend ? "#fff" : "#444" }}
                />
              )}
            </motion.button>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer hint */}
      <p className="text-center text-[11px] mt-2.5" style={{ color: "#3a3a3a" }}>
        Press{" "}
        <kbd
          className="px-1 py-0.5 rounded text-[10px]"
          style={{ background: "#1e1e1e", color: "#555", border: "1px solid #2a2a2a" }}
        >
          Enter
        </kbd>{" "}
        to send &nbsp;·&nbsp; AI can make mistakes — verify important info.
      </p>
    </div>
  );
};

export default ChatInput;