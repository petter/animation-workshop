"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Oppgave: Legg til animasjoner på modal og backdrop slik at de animerer inn og ut jevnt
 *
 * Tips:
 * - Les dokumentasjonen for AnimatePresence: https://motion.dev/docs/animate-presence
 * - Les dokumentasjonen for initial/animate/exit props: https://motion.dev/docs/animate
 * - Les dokumentasjonen for transition: https://motion.dev/docs/transition
 * - Backdrop kan animere opacity (gjennomsiktighet)
 * - Modal kan animere opacity, scale (størrelse) og y (vertikal posisjon)
 */
export function ModalAnimationTask() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 p-12">
      <Button onClick={() => setIsOpen(true)}>Åpne modal</Button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsOpen(false)}
              // Legg til animasjon på meg
            />

            {/* Modal Box */}
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setIsOpen(false)}
            >
              <motion.div
                className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
                // Legg til animasjon på meg
              >
                <h2 className="text-2xl font-bold mb-4">Modal tittel</h2>
                <p className="text-gray-600 mb-6">Jeg er en modal :)</p>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="flex-1"
                  >
                    Avbryt
                  </Button>
                  <Button onClick={() => setIsOpen(false)} className="flex-1">
                    Bekreft
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
