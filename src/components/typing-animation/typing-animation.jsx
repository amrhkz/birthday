"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingScreen from "../loading-screen/loading-screen";
import CodeLine from "../code-line/code-line";
import GlitchName from "../glitch-name/glitch-name";

const BirthdayHackLoading = () => {
  const [introFinished, setIntroFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const [showMain, setShowMain] = useState(false);
  const [showName, setShowName] = useState(false);
  const [showAfter, setShowAfter] = useState(false);

  const enterSoundRef = useRef(null);

  const introText = "Press Enter to continue...";
  const beforeText = `var u = 0, age = 1;
while(true){
  if(u == age){
    alert("Happy Birthday `;
  const name = "Marjan :)";
  const afterText = ` ");
    break;
  } else {
    u = u + 1;
  }
}`;

  // Initialize sounds
  useEffect(() => {
    enterSoundRef.current = new Audio("/mp3/btn-glitch.mp3");
    enterSoundRef.current.volume = 0.5;
  }, []);

  // Listener برای Enter
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!started && introFinished && e.key === "Enter") {
        // پخش افکت صوتی Enter
        if (enterSoundRef.current) {
          enterSoundRef.current.currentTime = 0;
          enterSoundRef.current.play().catch(() => {});
        }

        // شروع لودینگ بعد از کمی تاخیر
        setTimeout(() => {
          setStarted(true);
        }, 300);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [started, introFinished]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-green-400 font-mono relative">
      <AnimatePresence mode="wait">
        {/* Intro تایپ */}
        {!started && !introFinished && (
          <div className="flex items-center justify-center min-h-screen">
            <CodeLine
              text={introText}
              start={true}
              showCursorWhileTyping={true}
              onComplete={() => setIntroFinished(true)}
            />
          </div>
        )}

        {/* منتظر Enter */}
        {!started && introFinished && (
          <div className="flex items-center justify-center min-h-screen text-green-400 text-xl font-mono">
            {introText}
          </div>
        )}

        {/* لودینگ */}
        {started && !showMain && (
          <LoadingScreen key="loading" onComplete={() => setShowMain(true)} />
        )}

        {/* تایپ اصلی */}
        {started && showMain && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center justify-center space-y-2"
          >
            <CodeLine
              text={beforeText}
              start={showMain}
              onComplete={() => setShowName(true)}
              showCursorWhileTyping={true}
            />
            <GlitchName
              name={name}
              active={showName}
              showCursorWhileTyping={true}
              onComplete={() => setShowAfter(true)}
            />
            <CodeLine
              text={afterText}
              start={showAfter}
              showCursorWhileTyping={true}
              keepCursorAfterComplete={true}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BirthdayHackLoading;
