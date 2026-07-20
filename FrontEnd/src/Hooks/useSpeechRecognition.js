import { useState, useRef, useEffect } from "react";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const TOTAL_BARS = 25;

export default function useSpeechRecognition() {
  const recognitionRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const animationFrameRef = useRef(null);

  const [speechText, setSpeechText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState("");
  const [audioLevels, setAudioLevels] = useState(
    new Array(TOTAL_BARS).fill(8)
  );

  // ===============================
  // Update Waveform Animation
  // ===============================

  const updateWaveform = () => {
    if (!analyserRef.current) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    analyser.getByteFrequencyData(dataArray);

    const levels = [];
    const step = Math.max(1, Math.floor(bufferLength / TOTAL_BARS));

    for (let i = 0; i < TOTAL_BARS; i++) {
      const value = dataArray[i * step] || 0;
      levels.push(Math.max(8, Math.min(70, value * 0.7)));
    }

    setAudioLevels(levels);

    animationFrameRef.current = requestAnimationFrame(updateWaveform);
  };

  // ===============================
  // Start Listening
  // ===============================

  const startListening = async (language = "en-IN") => {
    if (!SpeechRecognition) {
      setError(
        "Speech Recognition is not supported in this browser."
      );
      return;
    }

    if (isListening) return;

    try {
      setSpeechText("");
      setError("");

      // Get microphone
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      mediaStreamRef.current = stream;

      // Audio Context
      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;

      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();

      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.8;

      source.connect(analyser);
      analyserRef.current = analyser;

      updateWaveform();

      // Speech Recognition
      const recognition = new SpeechRecognition();

      recognition.lang = language;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        let transcript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }

        setSpeechText(transcript.trim());
      };

      recognition.onerror = (event) => {
        switch (event.error) {
          case "not-allowed":
            setError("Microphone permission denied.");
            break;

          case "no-speech":
            setError("No speech detected. Please try again.");
            break;

          case "audio-capture":
            setError("Microphone not found.");
            break;

          case "network":
            setError("Network error. Please check your connection.");
            break;

          default:
            setError(`Error: ${event.error}`);
        }

        stopListening();
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error(err);
      setError("Unable to access microphone. Please check permissions.");
      setIsListening(false);
    }
  };

  // ===============================
  // Stop Listening
  // ===============================

  const stopListening = () => {
    recognitionRef.current?.stop();

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    if (
      audioContextRef.current &&
      audioContextRef.current.state !== "closed"
    ) {
      audioContextRef.current.close();
    }

    setAudioLevels(new Array(TOTAL_BARS).fill(8));
    setIsListening(false);
  };

  // ===============================
  // Reset Transcript
  // ===============================

  const resetTranscript = () => {
    setSpeechText("");
    setError("");
  };

  // ===============================
  // Cleanup
  // ===============================

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  return {
    speechText,
    audioLevels,
    isListening,
    error,
    startListening,
    stopListening,
    resetTranscript,
  };
}