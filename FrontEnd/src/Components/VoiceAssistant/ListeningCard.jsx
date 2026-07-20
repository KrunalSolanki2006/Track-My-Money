import { useEffect } from "react";
import { Mic, Square } from "lucide-react";
import { motion } from "framer-motion";

import AudioWaveform from "./AudioWaveform";
import TranscriptBox from "./TranscriptBox";
import useSpeechRecognition from "../../hooks/useSpeechRecognition";

export default function ListeningCard({
  transcript,
  setTranscript,
  setAssistantState,
  setExpenseData,
}) {
  const {
    speechText,
    isListening,
    error,
    startListening,
    stopListening,
    audioLevels,
  } = useSpeechRecognition();

  useEffect(() => {
    startListening();

    return () => stopListening();
  }, []);

  useEffect(() => {
    setTranscript(speechText);
  }, [speechText]);

  useEffect(() => {
    if (!isListening && speechText.trim() !== "") {
      setExpenseData(null);
      setAssistantState("processing");
    }
  }, [
    isListening,
    speechText,
    setAssistantState,
    setExpenseData,
  ]);

  return (
    <div className="space-y-5">

      {/* Mic */}

      <div className="flex flex-col items-center">

        <motion.div
          animate={{
            scale: isListening
              ? [1, 1.05, 1]
              : 1,
          }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
          }}
          className="
            h-14
            w-14
            rounded-full
            bg-emerald-500/10
            flex
            items-center
            justify-center
          "
        >
          <Mic
            size={26}
            className="text-emerald-500"
          />
        </motion.div>

        <p className="mt-3 text-sm text-neutral-400">
          Listening...
        </p>

      </div>

      {/* Wave */}

      <AudioWaveform
        audioLevels={audioLevels}
        isListening={isListening}
      />

      {/* Transcript */}

      <TranscriptBox transcript={transcript} />

      {/* Error */}

      {error && (
        <p className="text-sm text-red-400 text-center">
          {error}
        </p>
      )}

     

    </div>
  );
}