import { Bot, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";

const ChatHeader = () => {
  return (
    <div
      className="flex items-center justify-between px-5 py-3.5 border-b flex-shrink-0"
      style={{
        background: "linear-gradient(180deg, #161616 0%, #111111 100%)",
        borderColor: "#222222",
      }}
    >
      {/* Left — Avatar + Info */}
      <div className="flex items-center gap-4">
        {/* Gradient Avatar */}
        <div className="relative">
          <motion.div
            className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg"
            style={{
              background: "linear-gradient(135deg, #836565 0%, #5e3f3f 100%)",
              boxShadow: "0 4px 20px rgba(131,101,101,0.35)",
            }}
            animate={{ boxShadow: ["0 4px 20px rgba(131,101,101,0.3)", "0 4px 28px rgba(131,101,101,0.55)", "0 4px 20px rgba(131,101,101,0.3)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Bot size={22} className="text-white" />
          </motion.div>

          {/* Online indicator */}
          <motion.span
            className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
            style={{ background: "#4ade80", borderColor: "#111111" }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        </div>

        {/* Name + status */}
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-base font-bold text-white tracking-tight leading-none">
              TrackBot
            </h1>
          </div>
          <p className="text-[11px] mt-1 leading-none" style={{ color: "#555" }}>
            Smart Financial Companion
          </p>
        </div>
      </div>

      {/* Right — Badge */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border" style={{ background: "#181818", borderColor: "#2a2a2a" }}>
        <Zap size={11} style={{ color: "#836565" }} />
        <span className="text-[11px] font-medium" style={{ color: "#666" }}>
          AI Powered
        </span>
      </div>
    </div>
  );
};

export default ChatHeader;