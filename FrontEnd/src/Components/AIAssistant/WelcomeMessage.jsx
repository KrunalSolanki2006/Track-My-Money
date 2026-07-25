import { motion } from "framer-motion";

const WelcomeMessage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center text-center h-full px-6"
    >
      <h1 className="text-4xl font-bold text-[#111827] dark:text-[#FAFAFA]">
        Hello, Ghanshyam 
      </h1>

      <p className="mt-4 text-lg text-[#6B7280] dark:text-[#A1A1AA] max-w-md">
        I'm your Smart Financial Assistant.
        <br />
        How can I help you today?
      </p>
    </motion.div>
  );
};

export default WelcomeMessage;