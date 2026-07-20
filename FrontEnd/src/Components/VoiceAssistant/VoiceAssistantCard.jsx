import { AnimatePresence, motion } from "framer-motion";
import { X, Mic } from "lucide-react";

import ListeningCard from "./ListeningCard";
import ProcessingCard from "./ProcessingCard";
import ConfirmationCard from "./ConfirmationCard";
import SuccessCard from "./SuccessCard";
import ChatReplyCard from "./ChatReplyCard";

export default function VoiceAssistantCard({
  assistantState,
  setAssistantState,
  transcript,
  setTranscript,
  expenseData,
  setExpenseData,
  onClose,
}) {
  const renderContent = () => {
    switch (assistantState) {
      case "listening":
        return (
          <ListeningCard
            transcript={transcript}
            setTranscript={setTranscript}
            setAssistantState={setAssistantState}
            setExpenseData={setExpenseData}
          />
        );

      case "processing":
        return (
          <ProcessingCard
            transcript={transcript}
            setAssistantState={setAssistantState}
            setExpenseData={setExpenseData}
          />
        );

      case "confirmation":
        return (
          <ConfirmationCard
            expenseData={expenseData}
            setAssistantState={setAssistantState}
          />
        );

      case "success":
        return (
          <SuccessCard
            onClose={onClose}
          />
        );

      case "chat":
        return (
          <ChatReplyCard
            reply={expenseData?.reply}
            onClose={() => setAssistantState("listening")}
          />
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        y: 30,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: 30,
        scale: 0.96,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        w-[9w]
        max-w-md
        max-h-[85vh]

        overflow-hidden

        rounded-3xl

        border
        border-neutral-800

        bg-[#18181B]

        shadow-2xl
      "
    >
      {/* Header */}

      <div
        className="
          flex
          items-center
          justify-between

          px-5
          py-4

          border-b
          border-neutral-800
        "
      >
        <div className="flex items-center gap-3">

          <div
            className="
              h-10
              w-10

              rounded-xl

              bg-emerald-500/10

              flex
              items-center
              justify-center
            "
          >
            <Mic
              size={20}
              className="text-emerald-500"
            />
          </div>

          <div>

            <h2 className="font-semibold text-white">
              Voice Assistant
            </h2>

            <p className="text-xs text-neutral-400">
              Speak naturally
            </p>

          </div>

        </div>

        <button
          onClick={onClose}
          className="
            rounded-lg
            p-2

            hover:bg-neutral-800

            transition
          "
        >
          <X
            size={18}
            className="text-neutral-400"
          />
        </button>
      </div>

      {/* Body */}

      <div
        className="
          p-5

          overflow-y-auto

          max-h-[70vh]
        "
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={assistantState}
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -10,
            }}
            transition={{
              duration: 0.2,
            }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}