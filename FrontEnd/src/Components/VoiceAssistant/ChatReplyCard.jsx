import { Bot, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ChatReplyCard({
  reply,
  onClose,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-5"
    >
      {/* Icon */}
      <div className="flex justify-center">
        <div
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
          <Bot
            size={28}
            className="text-emerald-500"
          />
        </div>
      </div>

      {/* Heading */}
      <div className="text-center">
        <h2 className="text-lg font-semibold text-white">
          Assistant
        </h2>

        <p className="mt-1 text-sm text-neutral-500">
          Here's my response
        </p>
      </div>

      {/* Reply */}
      <div
        className="
          rounded-2xl
          border
          border-neutral-800
          bg-neutral-900
          p-4
        "
      >
        <p
          className="
            text-center
            text-sm
            leading-7
            text-neutral-300
          "
        >
          {reply}
        </p>
      </div>

      {/* Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClose}
        className="
          w-full
          h-11
          rounded-xl
          bg-emerald-500
          hover:bg-emerald-600
          transition-colors
          text-white
          font-medium
          flex
          items-center
          justify-center
          gap-2
        "
      >
        Continue

        <ArrowRight size={16} />
      </motion.button>
    </motion.div>
  );
}