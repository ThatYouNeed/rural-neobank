import { useState, useEffect, useRef } from "react";
import { t } from "../utils/translations";

export default function VoiceAssistant({ language, onCommand }) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      setSupported(true);
    }
  }, []);

  const shouldListen = useRef(false);

  useEffect(() => {
    shouldListen.current = listening;
  }, [listening]);

  useEffect(() => {
    if (!supported) return;
    if (!listening) return;

    console.log("VoiceAssistant initialization. Language:", language);

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = language === "te" ? "te-IN" : "en-IN";
    recognition.continuous = false; // Changed to false for better stability
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const lastResult = event.results[event.results.length - 1];
      const transcript = lastResult[0].transcript;
      console.log("Voice Result:", transcript);

      if (lastResult.isFinal) {
        onCommand(transcript);
        setListening(false);
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);

      // Detailed error alerting for debugging Telugu issues
      if (language === "te") {
        if (event.error === "no-speech") {
          // Ignore no-speech, just stop or retry? 
          // Usually implies timeout.
        } else if (event.error === "service-not-allowed") {
          alert("Telugu voice recognition is not supported by your browser. Please try using Google Chrome or switch to English.");
        } else {
          alert(`Voice Error (${event.error}). Please try again.`);
        }
      }

      if (event.error === "not-allowed") {
        alert("Microphone access denied. Please allow microphone permissions.");
      }
      setListening(false);
    };

    recognition.onend = () => {
      if (shouldListen.current) {
        try {
          console.log("Restarting recognition...");
          recognition.start();
        } catch (e) {
          // ignore
        }
      }
    };

    shouldListen.current = true;
    // Add a small delay to ensure previous instance cleanup is processed by browser
    const timer = setTimeout(() => {
      try {
        recognition.start();
      } catch (e) {
        console.error("Failed to start recognition:", e);
        setListening(false);
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      shouldListen.current = false;
      recognition.stop();
    };
  }, [listening, supported, language, onCommand]);

  function toggleListening() {
    setListening(!listening);
  }

  if (!supported) {
    return null;
  }

  return (
    <div style={styles.container}>
      <button
        onClick={toggleListening}
        style={{
          ...styles.button,
          background: listening ? "#ef4444" : "#3b82f6",
        }}
        title={listening ? t(language, "stop_listening") : t(language, "start_listening")}
      >
        {listening ? "🎤" : "🎙️"}
      </button>
      {listening && (
        <span style={styles.indicator}>{t(language, "listening")}...</span>
      )}
    </div>
  );
}

const styles = {
  container: {
    position: "fixed",
    bottom: 20,
    right: 20,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: "50%",
    border: "none",
    fontSize: 24,
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  indicator: {
    background: "white",
    padding: "8px 12px",
    borderRadius: 20,
    fontSize: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
};
