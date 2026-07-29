import { motion } from "framer-motion";
import { Mic, MicOff } from "lucide-react";

const VoiceButton = ({
  isListening = false,
  isTyping = false,
  onClick,
}) => {
  return (
    <div className="relative flex items-center justify-center">

      {/* Outer ripple rings (only while listening) */}
      {isListening && !isTyping && (
        <>
          <motion.span
            className="absolute rounded-full"
            style={{ border: "1.5px solid #836565", width: 44, height: 44 }}
            animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.span
            className="absolute rounded-full"
            style={{ border: "1px solid #836565", width: 44, height: 44 }}
            animate={{ scale: [1, 2.1], opacity: [0.4, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
          />
          <motion.span
            className="absolute rounded-full"
            style={{ border: "1px solid #836565", width: 44, height: 44 }}
            animate={{ scale: [1, 2.6], opacity: [0.25, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
          />
        </>
      )}

      {/* Core button */}
      <motion.button
        type="button"
        onClick={onClick}
        disabled={isTyping}
        title={isListening ? "Stop Listening" : "Start Voice Input"}
        whileTap={!isTyping ? { scale: 0.9 } : {}}
        whileHover={!isTyping ? { scale: 1.07 } : {}}
        animate={
          isListening && !isTyping
            ? {
                boxShadow: [
                  "0 0 0px rgba(131,101,101,0)",
                  "0 0 18px rgba(131,101,101,0.7)",
                  "0 0 0px rgba(131,101,101,0)",
                ],
              }
            : { boxShadow: "none" }
        }
        transition={{ duration: 1.2, repeat: isListening ? Infinity : 0 }}
        className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300"
        style={
          isTyping
            ? { background: "#232323", opacity: 0.45, cursor: "not-allowed" }
            : isListening
            ? { background: "linear-gradient(135deg, #836565, #5e3f3f)" }
            : {
                background: "#242424",
                border: "1px solid #333",
              }
        }
      >
        <motion.div
          animate={isListening && !isTyping ? { scale: [1, 1.12, 1] } : {}}
          transition={{ duration: 0.7, repeat: Infinity }}
          className="relative z-10"
        >
          {isListening ? (
            <MicOff size={18} className="text-white" />
          ) : (
            <Mic
              size={18}
              style={{ color: isTyping ? "#444" : "#836565" }}
            />
          )}
        </motion.div>
      </motion.button>
    </div>
  );
};

export default VoiceButton;