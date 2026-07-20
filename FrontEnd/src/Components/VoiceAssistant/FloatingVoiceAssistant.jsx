import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mic } from "lucide-react";

import VoiceAssistantCard from "./VoiceAssistantCard";

export default function FloatingVoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  const [assistantState, setAssistantState] = useState("idle");
  const [transcript, setTranscript] = useState("");
  const [expenseData, setExpenseData] = useState(null);

  const openAssistant = () => {
    setIsOpen(true);
    setAssistantState("listening");
  };

  const closeAssistant = () => {
    setIsOpen(false);
    setAssistantState("idle");
    setTranscript("");
    setExpenseData(null);
  };

  return (
    <>
      {/* Floating Mic Button */}

      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={openAssistant}
        className="
          fixed
          bottom-5
          right-5
          sm:bottom-6
          sm:right-6
          
          h-14
          w-14
          rounded-full
          bg-emerald-500
          hover:bg-emerald-600
          shadow-lg
          flex
          items-center
          justify-center
          transition-colors
        "
      >
        <Mic size={24} className="text-white" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeAssistant}
              className="
                fixed
                inset-0
                z-40
                bg-black/40
                overflow-x-hidden
              "
            />

            {/* Assistant Card */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.96,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
                y: 20,
              }}
              transition={{
                duration: 0.22,
              }}
              className="
                fixed
                bottom-24
                left-4
                right-4
                sm:left-auto
                sm:right-6
                z-50
                sm:w-[360px]
              "
            >
              <VoiceAssistantCard
                assistantState={assistantState}
                setAssistantState={setAssistantState}
                transcript={transcript}
                setTranscript={setTranscript}
                expenseData={expenseData}
                setExpenseData={setExpenseData}
                onClose={closeAssistant}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}