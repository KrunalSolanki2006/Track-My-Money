import { useState, useRef, useEffect, useCallback } from "react";

import SideManu from "../SideManu";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

import { sendMessage } from "../../Services/AIService/aiService";

const AIAssistant = () => {

  /* ==========================================================
      STATES  (unchanged)
  ========================================================== */

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false); 

  const recognitionRef = useRef(null);
  const transcriptRef = useRef("");

  /* Streaming interval ref — new */
  const streamIntervalRef = useRef(null);

  /* Clean up interval on unmount */
  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) {
        clearInterval(streamIntervalRef.current);
      }
    };
  }, []);

  /* ==========================================================
      HELPERS  (unchanged)
  ========================================================== */

  const getCurrentTime = () =>
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const parseAIResponse = (response) => {

    if (!response?.success) {
      return {
        success: false,
        action: "ERROR",
        message:
          response?.message ||
          "Unable to connect with AI Assistant.",
      };
    }

    return {

      success: response.data?.success ?? true,

      action:
        response.data?.action ||
        "GENERAL_CHAT",

      message:
        response.data?.message ||
        "No response received.",

      payload:
        response.data?.payload || null,

    };

  };

  /* ==========================================================
      STREAMING HELPER — new
      Simulates word-by-word reveal exactly like ChatGPT.
  ========================================================== */

  const startStreaming = useCallback((messageId, fullContent) => {

    // Clear any previous interval
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
    }

    let charIndex = 0;

    // Adaptive speed: faster for longer messages so it never drags
    const charsPerTick = Math.max(
      3,
      Math.floor(fullContent.length / 120)
    );

    streamIntervalRef.current = setInterval(() => {

      charIndex = Math.min(charIndex + charsPerTick, fullContent.length);

      const isDone = charIndex >= fullContent.length;

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? {
                ...msg,
                content: fullContent.slice(0, charIndex),
                isStreaming: !isDone,
              }
            : msg
        )
      );

      if (isDone) {
        clearInterval(streamIntervalRef.current);
        streamIntervalRef.current = null;
      }

    }, 16); // ~60 fps feels smooth

  }, []);

  /* ==========================================================
      SEND MESSAGE
  ========================================================== */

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

      console.log("Backend Response:", response);

      const ai = parseAIResponse(response);

      /* ── Create AI message shell (empty, streaming) ── */
      const aiMessageId = Date.now() + 1;

      const aiMessage = {
        id: aiMessageId,
        role: "assistant",
        content: "",          // will be filled by streaming
        action: ai.action,
        payload: ai.payload,
        time: getCurrentTime(),
        isStreaming: true,
      };

      setMessages((prev) => [...prev, aiMessage]);

      /* ── Kick off streaming reveal ── */
      startStreaming(aiMessageId, ai.message || "");

    } catch (error) {

      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "Something went wrong while contacting the AI assistant.",
          action: "ERROR",
          time: getCurrentTime(),
          isStreaming: false,
        },
      ]);

    } finally {

      setIsTyping(false);

    }

  };

  /* ==========================================================
      VOICE RECOGNITION  (unchanged)
  ========================================================== */

  const handleVoiceClick = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert(
        "Speech Recognition is not supported.\nPlease use Google Chrome or Microsoft Edge."
      );

      return;

    }

    if (!recognitionRef.current) {

      const recognition = new SpeechRecognition();

      recognition.lang = "en-IN";

      recognition.continuous = true;

      recognition.interimResults = false;

      recognition.maxAlternatives = 1;

      recognition.onstart = () => {

        console.log("🎤 Listening...");

        setIsListening(true);

      };

      recognition.onresult = (event) => {

        let transcript = "";

        for (
          let i = event.resultIndex;
          i < event.results.length;
          i++
        ) {

          if (event.results[i].isFinal) {

            transcript +=
              event.results[i][0].transcript + " ";

          }

        }

        if (!transcript.trim()) return;

        transcriptRef.current =
          transcriptRef.current +
          " " +
          transcript.trim();

        setInput(transcriptRef.current.trim());

      };

      recognition.onerror = (event) => {

        console.log(event.error);

        setIsListening(false);

        if (event.error === "not-allowed") {

          alert(
            "Please allow microphone permission."
          );

        }

      };

      recognition.onend = () => {

        console.log("Recognition Ended");

        if (isListening) {

          try {

            recognition.start();

          } catch (err) {}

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

      try {

        recognitionRef.current.start();

      } catch (err) {

        console.log(err);

      }

    }

  };

  /* ==========================================================
      UI
  ========================================================== */

  return (
    <div
      className="flex min-h-screen"
      style={{ background: "#0a0a0a" }}
    >

      {/* Sidebar */}
      <SideManu />

      {/* Main Content */}
      <div className="flex-1 p-2 sm:p-3 min-w-0   ">

        <div
          className="h-[calc(100vh-16px)] sm:h-[calc(100vh-24px)] rounded-2xl overflow-hidden flex flex-col"
          style={{
            background: "#111111",
            border: "1px solid #1e1e1e",
            boxShadow: "0 0 0 1px #181818, 0 20px 60px rgba(0,0,0,0.6)",
          }}
        >

          {/* Header */}
          <ChatHeader />

          {/* Messages */}
          <ChatMessages
            messages={messages}
            isTyping={isTyping}
            onSelectPrompt={handleSend}
          />

          {/* Input */}
          <ChatInput
            input={input}
            setInput={setInput}
            onSend={handleSend}
            isTyping={isTyping}
            isListening={isListening}
            onVoiceClick={handleVoiceClick}
          />

        </div>

      </div>

    </div>
  );

};

export default AIAssistant;