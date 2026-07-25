import { useState,useRef, useEffect} from "react";

import SideManu from "../SideManu";

import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

const AIAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Send Message
  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: input,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    const prompt = input;
    setInput("");

    // Dummy AI Response
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: `You said: "${prompt}"\n\nThis is a temporary AI response. Later this will come from your AI backend.`,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1200);
  };

  // Voice Button
  const recognitionRef = useRef(null);
  const transcriptRef = useRef("");

  const handleVoiceClick = () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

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
      let newTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          newTranscript += event.results[i][0].transcript + " ";
        }
      }

      if (!newTranscript.trim()) return;

      transcriptRef.current =
        transcriptRef.current + " " + newTranscript.trim();

      setInput(transcriptRef.current.trim());
    };

    recognition.onerror = (event) => {
      console.log("Speech Error:", event.error);

      setIsListening(false);

      if (event.error === "not-allowed") {
        alert("Please allow microphone permission.");
      }
    };

    recognition.onend = () => {
      console.log("🎤 Recognition Ended");

      // Restart automatically only if the user
      // hasn't manually stopped it.
      if (isListening) {
        try {
          recognition.start();
        } catch (err) {}
      }
    };

    recognitionRef.current = recognition;
  }

  // Stop Listening
  if (isListening) {
    setIsListening(false);

    recognitionRef.current.stop();
  }

  // Start Listening
  else {
    transcriptRef.current = input;

    setIsListening(true);

    try {
      recognitionRef.current.start();
    } catch (err) {
      console.log(err);
    }
  }
};





  return (
    <div className="flex min-h-screen dark:bg-[#0B0B0C] bg-[#FFFFFF]">
      {/* Sidebar */}
      <SideManu />

      {/* Main Content */}
      <div className="flex-1 p-3">
        <div className="h-[calc(100vh-48px)] rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] flex flex-col overflow-hidden">

          <ChatHeader />

          <ChatMessages
            messages={messages}
            isTyping={isTyping}
          />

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