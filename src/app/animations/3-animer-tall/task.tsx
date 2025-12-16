"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Oppgave: Animer tallene slik at de scroller jevnt til den nye verdien
 *
 * Tips:
 * - Les dokumentasjonen for useMotionValue: https://motion.dev/docs/useMotionValue
 * - Les dokumentasjonen for useSpring: https://motion.dev/docs/useSpring
 * - Les dokumentasjonen for useMotionValueEvent: https://motion.dev/docs/useMotionValueEvent
 * - Du må importere disse fra "motion/react"
 */
export function NumberCounterTask() {
  const [revenue, setRevenue] = useState(0);

  const handleIncrease = () => {
    const randomIncrease = Math.floor(Math.random() * 1000) + 1;
    setRevenue((prev) => prev + randomIncrease);
  };

  return (
    <div className="flex flex-col items-center gap-8 p-12">
      <div className="text-center">
        <div className="text-sm text-gray-500 mb-2">Inntekt</div>
        <div className="text-8xl font-bold font-mono text-gray-900">
          ${revenue.toLocaleString("en-US")}
        </div>
      </div>
      <Button onClick={handleIncrease}>Øk inntekt</Button>
    </div>
  );
}
