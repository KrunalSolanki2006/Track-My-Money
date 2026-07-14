import { motion } from "framer-motion";

const AnimatedText = ({
  text,
  children,
  className = "",
  delay = 0,
}) => {
  return (
    <motion.h1
      initial={{
        opacity: 0,
        y: 30,
        filter: "blur(10px)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children || text}
    </motion.h1>
  );
};

export default AnimatedText;
