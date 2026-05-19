"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Disclaimer } from "./Disclaimer";
import { LoadingScreen } from "./LoadingScreen";

type Phase = "disclaimer" | "loading" | "done";

const LOADING_MS = 3000;

export function SiteIntro() {
  const [phase, setPhase] = useState<Phase>("disclaimer");

  const handleAccept = () => {
    setPhase("loading");
    setTimeout(() => setPhase("done"), LOADING_MS);
  };

  return (
    <AnimatePresence mode="wait">
      {phase === "disclaimer" && <Disclaimer key="disclaimer" onAccept={handleAccept} />}
      {phase === "loading" && <LoadingScreen key="loading" />}
    </AnimatePresence>
  );
}
