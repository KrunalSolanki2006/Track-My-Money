import { motion } from "framer-motion";
import { Mic, MicOff } from "lucide-react";

const VoiceButton = ({ isListening, onClick }) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      animate={
        isListening
          ? {
              scale: [1, 1.08, 1],
            }
          : {}
      }
      transition={{
        duration: 1,
        repeat: isListening ? Infinity : 0,
      }}
      className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300
        ${
          isListening
            ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#262626] dark:text-gray-200 dark:hover:bg-[#333333]"
        }`}
    >
      {/* Ripple Animation */}
      {isListening && (
        <>
          <span className="absolute inset-0 rounded-full border-2 border-red-400 animate-ping"></span>
          <span className="absolute inset-0 rounded-full border border-red-300 opacity-70 scale-125"></span>
        </>
      )}

      <div className="relative z-10">
        {isListening ? (
          <MicOff size={20} />
        ) : (
          <Mic size={20} />
        )}
      </div>
    </motion.button>
  );
};

export default VoiceButton;