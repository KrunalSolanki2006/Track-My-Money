import { Bot } from "lucide-react";
import { motion } from "framer-motion";

const TypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex items-end gap-4"
    >
      {/* AI Avatar */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#2A2A2A] border border-[#303030] flex items-center justify-center">
        <Bot size={18} className="text-[#836565]" />
      </div>

      {/* Typing Bubble */}
      <div className="bg-[#232323] border border-[#303030] rounded-2xl rounded-bl-md px-5 py-4">
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{
                y: [0, -5, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: dot * 0.2,
              }}
              className="w-2.5 h-2.5 rounded-full bg-[#836565]"
            />
          ))}
        </div>

        <p className="text-xs text-[#6B7280] dark:text-[#A1A1AA] mt-3">
          AI is thinking...
        </p>
      </div>
    </motion.div>
  );
};

export default TypingIndicator;