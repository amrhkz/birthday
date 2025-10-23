"use client";
import { useState } from "react";
import BirthdayHackLoading from "../typing-animation/typing-animation";
import IntroScreen from "../intro-screen/intro-screen";


const BirthdayHackApp = () => {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <>
      {!introFinished ? (
        <IntroScreen onComplete={() => setIntroFinished(true)} />
      ) : (
        <BirthdayHackLoading />
      )}
    </>
  );
};

export default BirthdayHackApp;
