import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TextType = ({
  texts = ["Track My Money"],
  className = "",
  speed = 100, // same speed for typing & deleting
  pauseDuration = 2000,
  cursorCharacter = "|",
}) => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];

    let timer;

    if (!isDeleting) {
      // Typing
      if (displayText.length < currentText.length) {
        timer = setTimeout(() => {
          setDisplayText(
            currentText.slice(0, displayText.length + 1)
          );
        }, speed);
      } else {
        // Pause before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      // Deleting
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(
            currentText.slice(0, displayText.length - 1)
          );
        }, speed); // same speed here
      } else {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }
    }

    return () => clearTimeout(timer);
  }, [
    displayText,
    isDeleting,
    textIndex,
    texts,
    speed,
    pauseDuration,
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {displayText}

      {/* Blinking Cursor */}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
        }}
        className="inline-block ml-1"
      >
        {cursorCharacter}
      </motion.span>
    </motion.div>
  );
};

export default TextType;