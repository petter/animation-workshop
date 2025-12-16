"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { useProgress } from "./use-progress";

export function LoadingEffectSolution() {
  const { progress, isLoading, reset, start } = useProgress();

  return (
    <div className="flex flex-col items-center gap-8 p-12">
      <div className="relative">
        {/* Base text with low saturation blue */}
        <h1 className="text-8xl font-bold uppercase tracking-wider text-[hsl(220,8%,78%)]">
          LASTER INN
        </h1>

        {/* Overlay text with high saturation blue, clipped based on progress */}
        <motion.h1
          className="text-8xl font-bold uppercase tracking-wider text-[hsl(220,100%,50%)] absolute top-0 left-0"
          style={{
            textShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
          }}
          animate={{
            clipPath: `inset(0 ${100 - progress}% 0 0)`,
          }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 10,
          }}
        >
          LASTER INN
        </motion.h1>
      </div>
      <div className="flex gap-4">
        <Button onClick={start} disabled={isLoading}>
          Start loading
        </Button>
        <Button onClick={reset} variant="outline">
          Reset
        </Button>
      </div>
      <div className="text-sm text-gray-500">
        Progress: {progress.toFixed(0)}%
      </div>
    </div>
  );
}
