"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const TalkingBot = ({ imageSrc, repeatMessage = "Press ENTER to continue", canSpeak, stopSpeaking }) => {
  const synthRef = useRef(null);
  const timeoutRef = useRef(null); // برای نگهداری Timeout

  const speak = () => {
    if (!synthRef.current || !canSpeak || stopSpeaking) return;

    const utterance = new SpeechSynthesisUtterance(repeatMessage);
    utterance.pitch = 1;
    utterance.rate = 1;
    utterance.volume = 1;

    const setVoiceAndSpeak = (voices) => {
      const zira = voices.find((v) => v.name.includes("Zira"));
      if (zira) utterance.voice = zira;

      utterance.onend = () => {
        if (!stopSpeaking) {
          timeoutRef.current = setTimeout(speak, 500); // دوباره حرف بزن
        }
      };

      synthRef.current.cancel();
      synthRef.current.speak(utterance);
    };

    const voices = synthRef.current.getVoices();
    if (voices.length > 0) {
      setVoiceAndSpeak(voices);
    } else {
      const handleVoicesChanged = () => {
        setVoiceAndSpeak(synthRef.current.getVoices());
        window.speechSynthesis.removeEventListener(
          "voiceschanged",
          handleVoicesChanged
        );
      };
      window.speechSynthesis.addEventListener(
        "voiceschanged",
        handleVoicesChanged
      );
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    synthRef.current = window.speechSynthesis;
  }, []);

  useEffect(() => {
    if (canSpeak && !stopSpeaking) speak();

    if (stopSpeaking) {
      // لغو صحبت و پاک کردن هر Timeout در حال اجرا
      synthRef.current.cancel();
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  }, [canSpeak, stopSpeaking]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center select-none relative"
      animate={{ y: 0 }}
    >
      <div className="relative w-32 h-32">
        <img
          src={imageSrc}
          alt="Bot"
          className="w-full h-full object-contain transition-transform duration-300"
          style={{
            filter: "drop-shadow(0 0 4px #009999)",
          }}
        />

        {/* چشم‌ها */}
        <div className="absolute top-[42%] left-[28%] w-[15%] h-[15%] rounded-full bg-green-700 opacity-70"></div>
        <div className="absolute top-[42%] right-[28%] w-[15%] h-[15%] rounded-full bg-green-700 opacity-70"></div>
      </div>

      <p className="text-green-300 text-sm mt-2 font-mono">{repeatMessage}</p>
    </motion.div>
  );
};

export default TalkingBot;
