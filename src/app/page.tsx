"use client";

import { useState } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Ryukishim } from "@/components/personalPage";
import { Codedbyryuk } from "@/components/developerPage";
import { ModeTransition } from "@/components/modeTransition";

type Mode = "personal" | "developer";

const HONOR_REDUCED_MOTION = true;

export default function Home() {
  const [mode, setMode] = useState<Mode>("developer");
  const [target, setTarget] = useState<Mode | null>(null);
  const systemReduce = useReducedMotion();
  const reduced = HONOR_REDUCED_MOTION && !!systemReduce;

  const onSwitch = () => {
    if (target) return;
    setTarget(mode === "personal" ? "developer" : "personal");
  };

  return (
    <MotionConfig reducedMotion={HONOR_REDUCED_MOTION ? "user" : "never"}>
      <Navbar mode={mode} onSwitch={onSwitch} />

      {mode === "personal" ? <Ryukishim /> : <Codedbyryuk />}

      {target && (
        <ModeTransition
          key={target}
          to={target}
          reduced={reduced}
          onCovered={() => {
            window.scrollTo(0, 0);
            setMode(target);
          }}
          onDone={() => setTarget(null)}
        />
      )}
    </MotionConfig>
  );
}