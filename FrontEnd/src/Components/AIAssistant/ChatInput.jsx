import { useEffect, useRef } from "react";
import { SendHorizontal } from "lucide-react";
import VoiceButton from "./VoiceButton";

const ChatInput = ({
  input = "",
  setInput = () => {},
  onSend = () => {},
  isTyping = false,
  isListening = false,
  onVoiceClick = () => {},
}) => {
  const textareaRef = useRef(null);

  // Auto Resize Textarea
  useEffect(() => {
    if (!textareaRef.current) return;

    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  }, [input]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (!input.trim() || isTyping) return;

      onSend();
    }
  };

  return (
    <div className="border-t bg-[#FFFFFF]  dark:bg-[#151515] dark:border-[#262626] border-[#b1b1b1] p-5">
      <div className="flex items-end gap-3">

        {/* Input Box */}
        <div className="flex-1 bg-[#232323] border border-[#303030] rounded-2xl px-4 py-3 focus-within:border-[#836565] transition-colors">

          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            disabled={isTyping}
            placeholder="Ask anything about your finances..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent resize-none outline-none text-white placeholder:text-gray-500 max-h-40"
          />

        </div>

        {/* Voice Button */}

        <VoiceButton
          isListening={isListening}
          onClick={onVoiceClick}
        />

        {/* Send Button */}

        <button
          onClick={onSend}
          disabled={!input.trim() || isTyping}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200
          ${
            input.trim() && !isTyping
              ? "bg-[#836565] hover:scale-105"
              : "bg-[#2A2A2A] cursor-not-allowed"
          }`}
        >
          <SendHorizontal
            size={20}
            className="text-white"
          />
        </button>

      </div>

      {/* Footer */}

      <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] text-center mt-3">
        AI can make mistakes. Verify important financial information.
      </p>
    </div>
  );
};

export default ChatInput;