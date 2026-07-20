import { motion } from "framer-motion";

export default function AudioWaveform({
  audioLevels = [],
  isListening,
}) {
  return (
    <div
      className="
        flex
        items-center
        justify-center

        h-24
        rounded-2xl

        bg-neutral-900
        border
        border-neutral-800

        px-4
      "
    >
      <div className="flex items-end gap-[4px] h-14">
        {audioLevels.map((level, index) => (
          <motion.div
            key={index}
            animate={{
              height: isListening
                ? `${Math.max(8, level)}px`
                : [8, 14, 8],
              opacity: isListening ? 1 : 0.5,
            }}
            transition={{
              duration: isListening ? 0.08 : 1,
              repeat: isListening ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="
              w-[4px]
              rounded-full
              bg-emerald-500
            "
          />
        ))}
      </div>
    </div>
  );
}