import { Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const PHRASES = [
  "Analyzing your expenses...",
  "Crunching the numbers...",
  "Processing your request...",
  "Thinking carefully...",
  "Fetching your data...",
];

const TypingIndicator = () => {
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % PHRASES.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="flex items-end gap-3"
    >
      {/* Avatar */}
      <div
        className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
        style={{
          background: "linear-gradient(135deg, #836565, #5e3f3f)",
          boxShadow: "0 2px 12px rgba(131,101,101,0.35)",
        }}
      >
        <Bot size={16} className="text-white" />
      </div>

      {/* Bubble */}
      <div
        className="rounded-2xl rounded-bl-sm px-5 py-4"
        style={{
          background: "#1a1a1a",
          border: "1px solid #272727",
        }}
      >
        {/* Animated dots */}
        <div className="flex items-center gap-1.5 mb-2.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full"
              style={{ background: "#836565" }}
              animate={{
                scale: [0.6, 1.15, 0.6],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: i * 0.18,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Cycling phrase */}
        <AnimatePresence mode="wait">
          <motion.p
            key={phraseIdx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.28 }}
            className="text-xs"
            style={{ color: "#5a5a5a" }}
          >
            {PHRASES[phraseIdx]}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default TypingIndicator;