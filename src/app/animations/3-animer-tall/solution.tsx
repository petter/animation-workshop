"use client";

import { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
} from "motion/react";
import { Button } from "@/components/ui/button";

export function NumberCounterSolution() {
  const [revenue, setRevenue] = useState(0);
  const [displayValue, setDisplayValue] = useState(0);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useMotionValueEvent(spring, "change", (latest) => {
    setDisplayValue(Math.floor(latest));
  });

  const handleIncrease = () => {
    const randomIncrease = Math.floor(Math.random() * 1000) + 1;
    const newRevenue = revenue + randomIncrease;
    setRevenue(newRevenue);
    motionValue.set(newRevenue);
  };

  return (
    <div className="flex flex-col items-center gap-8 p-12">
      <div className="text-center">
        <div className="text-sm text-gray-500 mb-2">Inntekt</div>
        <motion.div
          className="text-8xl font-bold font-mono text-gray-900"
          initial={false}
        >
          ${displayValue.toLocaleString("en-US")}
        </motion.div>
      </div>
      <Button onClick={handleIncrease}>Øk inntekt</Button>
    </div>
  );
}
