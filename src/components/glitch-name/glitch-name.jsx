"use client";
import { useEffect, useState, useRef } from "react";

const GlitchName = ({
  name,
  active,
  showCursorWhileTyping = false,
  onComplete,
}) => {
  const [displayName, setDisplayName] = useState("");
  const [finished, setFinished] = useState(false);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";
  const glitchSound = useRef(null);

  useEffect(() => {
    // افکت صوتی تایپ/گلیچ
    if (!glitchSound.current) {
      glitchSound.current = new Audio("/mp3/text-2.mp3"); // همان صدای تایپ
      glitchSound.current.volume = 0.7;
    }
  }, []);

  useEffect(() => {
    if (!active || finished) return;

    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const result = name
        .split("")
        .map((char, i) => {
          if (frame < i * 3) return "";
          if (frame < i * 3 + 10)
            return letters[Math.floor(Math.random() * letters.length)];
          return char;
        })
        .join("");
      setDisplayName(result);

      // پخش صدا هنگام تغییر کاراکتر
      if (glitchSound.current) {
        glitchSound.current.currentTime = 0;
        glitchSound.current.play().catch(() => {});
      }

      if (result === name) {
        clearInterval(interval);
        setFinished(true);
        if (onComplete) setTimeout(onComplete, 500);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [active, finished, name, onComplete]);

  if (!active && displayName === "") return null;

  return (
    <div className="relative text-4xl md:text-5xl font-mono text-green-400 text-center">
      {finished ? name : displayName}
      {showCursorWhileTyping && !finished && (
        <span className="animate-blink ml-1">_</span>
      )}
      <style jsx>{`
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0.3; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>
    </div>
  );
};

export default GlitchName;
