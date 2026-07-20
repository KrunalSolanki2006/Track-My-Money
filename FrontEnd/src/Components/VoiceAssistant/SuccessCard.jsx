import { CheckCircle2 } from "lucide-react";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function SuccessCard({ onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.9,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        flex
        flex-col
        items-center
        justify-center
        py-8
      "
    >
      {/* Icon */}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 15,
        }}
        className="
          h-16
          w-16
          rounded-full
          bg-emerald-500/10
          flex
          items-center
          justify-center
        "
      >
        <CheckCircle2
          size={34}
          className="text-emerald-500"
        />
      </motion.div>

      {/* Title */}

      <h2 className="mt-4 text-xl font-semibold text-white">
        Expense Saved
      </h2>

      {/* Subtitle */}

      <p className="mt-2 text-sm text-neutral-400 text-center">
        Your expense has been added successfully.
      </p>
    </motion.div>
  );
}