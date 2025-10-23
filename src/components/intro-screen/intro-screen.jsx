"use client";
import { useEffect, useState, useRef } from "react";

const IntroScreen = ({ text, onEnter }) => {
  const [typed, setTyped] = useState("");
  const [finished, setFinished] = useState(false);
  const typingSoundRef = useRef(null);

  // initialize sound
  useEffect(() => {
    typingSoundRef.current = new Audio("/mp3/text.mp3");
    typingSoundRef.current.volume = 0.7;
  }, []);

  // تایپ متن
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(text.slice(0, i + 1));
      if (typingSoundRef.current) {
        typingSoundRef.current.currentTime = 0;
        typingSoundRef.current.play().catch(() => {});
      }
      i++;
      if (i > text.length) {
        clearInterval(interval);
        setFinished(true);
      }
    }, 50); // سرعت تایپ

    return () => clearInterval(interval);
  }, [text]);

  // Listener برای Enter
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (finished && e.key === "Enter") {
        onEnter();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [finished, onEnter]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-green-400 font-mono text-center px-4">
      <div className="text-xl md:text-2xl">
        {typed}
        {finished || <span className="animate-blink ml-1">_</span>}
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0.3; }
        }
        .animate-blink { animation: blink 1s infinite; }
      `}</style>
    </div>
  );
};

export default IntroScreen;
