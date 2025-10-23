"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const LoadingScreen = ({ onComplete }) => {
  const [binaryText, setBinaryText] = useState("");
  const [loadingDots, setLoadingDots] = useState("");
  const [progress, setProgress] = useState(0);
  const loadingAudioRef = useRef(null); // نگهداری صدای لودینگ

  // افکت صوتی لودینگ
  useEffect(() => {
    if (!loadingAudioRef.current) {
      loadingAudioRef.current = new Audio("/mp3/loading-3.mp3");
      loadingAudioRef.current.volume = 0.5;
      loadingAudioRef.current.loop = true; // loop تا پایان لودینگ
    }
    loadingAudioRef.current.play().catch(() => {});

    return () => {
      // وقتی کامپوننت unmount شد یا لودینگ تمام شد صدا قطع شود
      if (loadingAudioRef.current) {
        loadingAudioRef.current.pause();
        loadingAudioRef.current.currentTime = 0;
      }
    };
  }, []);

  // افکت باینری
  useEffect(() => {
    const interval = setInterval(() => {
      const randomBinary = Array.from({ length: 32 }, () =>
        Math.random() > 0.5 ? "1" : "0"
      ).join("");
      setBinaryText(randomBinary);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // نقطه‌های لودینگ
  useEffect(() => {
    const dots = [".", "..", "..."];
    let i = 0;
    const interval = setInterval(() => {
      setLoadingDots(dots[i]);
      i = (i + 1) % dots.length;
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // نوار پیشرفت
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // توقف صدا قبل از کامل شدن
          if (loadingAudioRef.current) {
            loadingAudioRef.current.pause();
            loadingAudioRef.current.currentTime = 0;
          }
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      key="loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center"
    >
      <div className="text-lg md:text-2xl tracking-widest mb-8">
        {binaryText}
      </div>
      <div className="w-64 h-2 bg-green-900 rounded-full overflow-hidden relative">
        <div
          className="h-full bg-green-400 transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="mt-4 text-green-500 text-sm md:text-base animate-blink">
        Loading{loadingDots} {progress}%
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50%, 100% { opacity: 1; }
          25%, 75% { opacity: 0.3; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>
    </motion.div>
  );
};

export default LoadingScreen;
