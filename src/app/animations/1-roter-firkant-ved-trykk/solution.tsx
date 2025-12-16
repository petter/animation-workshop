"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export function SimpleRotationSolution() {
  const [isRotated, setIsRotated] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 p-12">
      <motion.div
        className="w-64 h-64 bg-lime-500 rounded-xl"
        animate={{ rotate: isRotated ? 90 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />
      <Button onClick={() => setIsRotated(!isRotated)}>Roter firkant</Button>
    </div>
  );
}
