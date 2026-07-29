import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, Sparkles } from "lucide-react";

const capabilities = [
  "Track & analyse expenses",
  "Generate PDF reports",
  "Budget management",
  "Financial guidance",
];

const WelcomeMessage = () => {
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    const fetchName = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/profile/MyProfile", {
          credentials: "include",
        });
        const data = await res.json();
        // profile API returns { profile: { name: "..." } } or { name: "..." }
        const fullName = data?.profile?.name || data?.name || "";
        if (fullName) {
          setFirstName(fullName.split(" ")[0]); // use first name only
        }
      } catch {
        // silently fall back — heading shows nothing after "Hello"
      }
    };
    fetchName();
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center text-center h-full px-4 py-10 overflow-y-auto"
    >
      {/* Glow orb */}
      <motion.div
        className="relative mb-7"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: "backOut" }}
      >
        {/* Outer glow */}
        <motion.div
          className="absolute inset-0 rounded-3xl"
          style={{ background: "rgba(131,101,101,0.22)", filter: "blur(20px)" }}
          animate={{ opacity: [0.4, 0.75, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <div
          className="relative w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl"
          style={{
            background: "linear-gradient(135deg, #836565 0%, #5e3f3f 100%)",
            boxShadow: "0 8px 32px rgba(131,101,101,0.5)",
          }}
        >
          <Bot size={38} className="text-white" />
        </div>
      </motion.div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #ffffff 30%, #836565 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Hello{firstName ? `, ${firstName}!` : " there!"}
          </h1>
        </div>

        <p className="text-base sm:text-lg mt-2" style={{ color: "#666" }}>
          I'm your <span style={{ color: "#836565", fontWeight: 600 }}>Ai Assistant</span> — ask me anything about your money.
        </p>
      </motion.div>

      {/* Capability pills */}
      <motion.div
        className="flex flex-wrap items-center justify-center gap-2 mt-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.35 }}
      >
        {capabilities.map((cap) => (
          <span
            key={cap}
            className="px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(131,101,101,0.1)",
              border: "1px solid rgba(131,101,101,0.25)",
              color: "#a07878",
            }}
          >
            {cap}
          </span>
        ))}
      </motion.div>


    </motion.div>
  );
};

export default WelcomeMessage;