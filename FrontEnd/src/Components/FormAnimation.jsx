import { motion, AnimatePresence } from "framer-motion";

function FormAnimation({ show, children }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 25,
          }}
          className="fixed inset-0 flex items-center justify-center z-50"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FormAnimation;