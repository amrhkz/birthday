"use client";
import { useEffect, useState, useRef } from "react";

const CodeLine = ({
  text,
  start,
  onComplete,
  showCursorWhileTyping = false,
  keepCursorAfterComplete = false,
}) => {
  const [typed, setTyped] = useState("");
  const [finished, setFinished] = useState(false);
  const typingSoundRef = useRef(null);

  useEffect(() => {
    if (!typingSoundRef.current) {
      typingSoundRef.current = new Audio("/mp3/text-2.mp3"); // صدای تایپ
      typingSoundRef.current.volume = 0.7;
    }
  }, []);

  useEffect(() => {
    if (!start || finished) return;

    let i = 0;
    const interval = setInterval(() => {
      // اضافه کردن کاراکتر بعدی
      setTyped(text.slice(0, i + 1));

      // پخش صدا
      if (typingSoundRef.current) {
        typingSoundRef.current.currentTime = 0;
        typingSoundRef.current.play().catch(() => {});
      }

      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setFinished(true);
        if (onComplete) onComplete();
      }
    }, 40); // سرعت تایپ

    return () => clearInterval(interval);
  }, [start, finished, text, onComplete]);

  const showCursor =
    (showCursorWhileTyping && !finished) || keepCursorAfterComplete;

  if (!start && typed === "") return null;

  return (
    <pre className="text-green-400 font-mono text-start md:text-xl leading-relaxed whitespace-pre-wrap w-full">
      {typed}
      {showCursor && <span className="animate-blink ml-1">_</span>}
      <style jsx>{`
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0.3; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>
    </pre>
  );
};

export default CodeLine;
