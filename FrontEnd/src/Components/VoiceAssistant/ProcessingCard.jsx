import { Brain, LoaderCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect } from "react";

export default function ProcessingCard({
  transcript,
  setAssistantState,
  setExpenseData,
}) {
  useEffect(() => {
    const processVoice = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/api/voice/process",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
              transcript,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to process voice.");
        }

        const data = await response.json();

        setExpenseData(data);

        if (data.intent === "transaction") {
          setAssistantState("confirmation");
        } else {
          setAssistantState("chat");
        }
      } catch (error) {
        console.error("Voice Processing Error:", error);
      }
    };

    processVoice();
  }, [transcript]);

  return (
    <div className="space-y-5">

      {/* AI Icon */}

      <div className="flex flex-col items-center">

        <motion.div
          animate={{
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.6,
          }}
          className="
            h-14
            w-14
            rounded-full
            bg-emerald-500/10
            flex
            items-center
            justify-center
          "
        >
          <Brain
            size={26}
            className="text-emerald-500"
          />
        </motion.div>

        <h2 className="mt-3 text-lg font-semibold text-white">
          Understanding...
        </h2>

      </div>

      {/* Transcript */}

      <div
        className="
          rounded-xl
          border
          border-neutral-800
          bg-neutral-900
          p-4
        "
      >
        <p className="text-xs text-neutral-500 mb-2">
          Transcript
        </p>

        <p className="text-sm text-neutral-200 break-words">
          {transcript}
        </p>
      </div>

      {/* Loading */}

      <div
        className="
          flex
          items-center
          justify-center
          gap-3
          rounded-xl
          border
          border-neutral-800
          bg-neutral-900
          py-4
        "
      >
        <LoaderCircle
          size={18}
          className="animate-spin text-emerald-500"
        />

        <span className="text-sm text-neutral-300">
          Processing your request...
        </span>
      </div>

    </div>
  );
}