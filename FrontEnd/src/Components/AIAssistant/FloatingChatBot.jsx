import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Sparkles, Zap, SendHorizontal, Loader2 } from "lucide-react";

import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import { sendMessage } from "../../Services/AIService/aiService";
import VoiceButton from "./VoiceButton";

/* ─────────────────────────────────────────
   Floating AI Chatbot — FAB + Modal
───────────────────────────────────────── */
const FloatingChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);

  /* ── Chat state ── */
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);
  const transcriptRef = useRef("");
  const streamIntervalRef = useRef(null);

  /* Clean up on unmount */
  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
    };
  }, []);

  /* Close with Escape */
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* Prevent body scroll when open */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* ── Helpers ── */
  const getCurrentTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const parseAIResponse = (response) => {
    if (!response?.success) {
      return {
        success: false,
        action: "ERROR",
        message: response?.message || "Unable to connect with AI Assistant.",
      };
    }
    return {
      success: response.data?.success ?? true,
      action: response.data?.action || "GENERAL_CHAT",
      message: response.data?.message || "No response received.",
      payload: response.data?.payload || null,
    };
  };

  /* ── Streaming reveal ── */
  const startStreaming = useCallback((messageId, fullContent) => {
    if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);

    let charIndex = 0;
    const charsPerTick = Math.max(3, Math.floor(fullContent.length / 120));

    streamIntervalRef.current = setInterval(() => {
      charIndex = Math.min(charIndex + charsPerTick, fullContent.length);
      const isDone = charIndex >= fullContent.length;

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? { ...msg, content: fullContent.slice(0, charIndex), isStreaming: !isDone }
            : msg
        )
      );

      if (isDone) {
        clearInterval(streamIntervalRef.current);
        streamIntervalRef.current = null;
      }
    }, 16);
  }, []);

  /* ── Send message ── */
  const handleSend = async (message) => {
    const userMessage = message.trim();
    if (!userMessage || isTyping) return;

    const userChat = {
      id: Date.now(),
      role: "user",
      content: userMessage,
      time: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userChat]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await sendMessage(userMessage);
      const ai = parseAIResponse(response);

      const aiMessageId = Date.now() + 1;
      const aiMessage = {
        id: aiMessageId,
        role: "assistant",
        content: "",
        action: ai.action,
        payload: ai.payload,
        time: getCurrentTime(),
        isStreaming: true,
      };

      setMessages((prev) => [...prev, aiMessage]);
      startStreaming(aiMessageId, ai.message || "");
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "Something went wrong while contacting the AI assistant.",
          action: "ERROR",
          time: getCurrentTime(),
          isStreaming: false,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  /* ── Voice recognition ── */
  const handleVoiceClick = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported.\nPlease use Chrome or Edge.");
      return;
    }

    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-IN";
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);

      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal)
            transcript += event.results[i][0].transcript + " ";
        }
        if (!transcript.trim()) return;
        transcriptRef.current = (transcriptRef.current + " " + transcript).trim();
        setInput(transcriptRef.current.trim());
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === "not-allowed") alert("Please allow microphone permission.");
      };

      recognition.onend = () => {
        if (isListening) {
          try { recognition.start(); } catch (_) {}
        }
      };

      recognitionRef.current = recognition;
    }

    if (isListening) {
      setIsListening(false);
      recognitionRef.current.stop();
    } else {
      transcriptRef.current = input;
      setIsListening(true);
      try { recognitionRef.current.start(); } catch (_) {}
    }
  };

  /* ─────────────────── UI ─────────────────── */
  return (
    <>
      {/* ── Floating Action Button ── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="fab"
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.93 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #836565 0%, #5e3f3f 100%)",
              boxShadow: "0 8px 32px rgba(131,101,101,0.55), 0 0 0 1px rgba(131,101,101,0.2)",
            }}
            aria-label="Open AI Assistant"
          >
            {/* Pulse ring */}
            <motion.span
              className="absolute inset-0 rounded-2xl"
              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{ background: "rgba(131,101,101,0.35)" }}
            />
            <Bot size={28} className="text-white relative z-10" />

            
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Backdrop + Chat Modal ── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 "
              style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}
            />

            {/* Chat Panel — centered */}
            <motion.div
  key="chatpanel"
  initial={{ opacity: 0, scale: 0.9, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.9, y: 20 }}
  transition={{ type: "spring", stiffness: 300, damping: 24 }}
  className="fixed inset-0 z-50 flex flex-col m-25 ml-100 mr-100
             
             rounded-3xl overflow-hidden"
  style={{
    background: "#111111",
    border: "1px solid #1e1e1e",
    boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
  }}
  onClick={(e) => e.stopPropagation()}
>
              {/* ── Modal Header ── */}
              <div
                className="flex items-center justify-between px-5 py-3.5 flex-shrink-0"
                style={{
                  background: "linear-gradient(180deg, #161616 0%, #111111 100%)",
                  borderBottom: "1px solid #222222",
                }}
              >
                {/* Left — Avatar + Info */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <motion.div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg"
                      style={{
                        background: "linear-gradient(135deg, #836565 0%, #5e3f3f 100%)",
                        boxShadow: "0 4px 20px rgba(131,101,101,0.35)",
                      }}
                      animate={{
                        boxShadow: [
                          "0 4px 20px rgba(131,101,101,0.3)",
                          "0 4px 28px rgba(131,101,101,0.55)",
                          "0 4px 20px rgba(131,101,101,0.3)",
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Bot size={22} className="text-white" />
                    </motion.div>

                    {/* Online indicator */}
                    <motion.span
                      className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                      style={{ background: "#4ade80", borderColor: "#111111" }}
                      animate={{ scale: [1, 1.4, 1], opacity: [0.85, 1, 0.85] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h2 className="text-base font-bold text-white tracking-tight leading-none">
                        TrackBot
                      </h2>
                    </div>
                    <p className="text-[11px] mt-1 leading-none" style={{ color: "#555" }}>
                      Smart Financial Companion
                    </p>
                  </div>
                </div>

                {/* Right — Badge + Close */}
                <div className="flex items-center gap-3">
                  <div
                    className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border"
                    style={{ background: "#181818", borderColor: "#2a2a2a" }}
                  >
                    <Zap size={11} style={{ color: "#836565" }} />
                    <span className="text-[11px] font-medium" style={{ color: "#666" }}>
                      AI Powered
                    </span>
                  </div>

                  {/* Close button */}
                  <motion.button
                    onClick={() => setIsOpen(false)}
                    whileHover={{ scale: 1.1, background: "#2a2a2a" }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors"
                    style={{ background: "#1e1e1e", border: "1px solid #2e2e2e" }}
                    aria-label="Close AI Assistant"
                  >
                    <X size={15} style={{ color: "#888" }} />
                  </motion.button>
                </div>
              </div>

              {/* ── Messages ── */}
              <ChatMessages
                messages={messages}
                isTyping={isTyping}
                onSelectPrompt={handleSend}
              />

              {/* ── Input ── */}
              <ChatInput
                input={input}
                setInput={setInput}
                onSend={handleSend}
                isTyping={isTyping}
                isListening={isListening}
                onVoiceClick={handleVoiceClick}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChatBot;
