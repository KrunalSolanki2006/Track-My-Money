import { MessageSquareText } from "lucide-react";
import { motion } from "framer-motion";

export default function TranscriptBox({ transcript }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
      <div className="mb-3 flex items-center gap-2">
        <MessageSquareText
          size={18}
          className="text-emerald-400"
        />

        <span className="text-sm font-medium text-white">
          Transcript
        </span>
      </div>

      <motion.div
        layout
        className="
          min-h-[72px]
          rounded-xl
          bg-neutral-800
          px-4
          py-3
          flex
          items-center
        "
      >
        {transcript?.trim() ? (
          <motion.p
            key={transcript}
            initial={{
              opacity: 0,
              y: 6,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.2,
            }}
            className="
              text-sm
              sm:text-base
              text-white
              break-words
              leading-7
            "
          >
            {transcript}
          </motion.p>
        ) : (
          <motion.p
            animate={{
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
            className="
              text-sm
              italic
              text-neutral-500
            "
          >
            Listening...
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}