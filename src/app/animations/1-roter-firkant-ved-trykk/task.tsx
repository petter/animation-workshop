"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

/**
 * Oppgave: Legg til animasjon på firkanten slik at den roterer 90 grader ved hvert klikk
 *
 * Tips:
 * - Les dokumentasjonen for animate prop: https://motion.dev/docs/animate
 * - Les dokumentasjonen for transition: https://motion.dev/docs/transition
 * - Bruk isRotated state til å bestemme rotasjonsvinkelen
 */
export function SimpleRotationTask() {
  const [isRotated, setIsRotated] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 p-12">
      <motion.div
        className="w-64 h-64 bg-pink-500 rounded-xl"
        // Legg til animasjon på meg
      />
      <Button onClick={() => setIsRotated(!isRotated)}>Roter firkant</Button>
    </div>
  );
}
