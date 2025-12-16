"use client";

import { Button } from "@/components/ui/button";
import { useProgress } from "./use-progress";

/**
 * Oppgave: Animer loading-effekten ved å fylle teksten "LASTER INN" fra venstre til høyre
 * basert på progress-prosenten.
 *
 * Du skal:
 * - Animatere clipPath på den overliggende teksten basert på progress
 * - Teksten skal fylles fra venstre til høyre når progress øker
 * - Bruk motion.h1 med animate prop og clipPath
 *
 * Tips:
 * - Les dokumentasjonen for animate prop: https://motion.dev/docs/animate
 * - Les dokumentasjonen for transition: https://motion.dev/docs/transition
 * - Du kan bruke clipPath med inset() for å klippe teksten
 */
export function LoadingEffectTask() {
  const { progress, isLoading, reset, start } = useProgress();
  return (
    <div className="flex flex-col items-center gap-8 p-12">
      <div className="relative">
        <h1 className="text-8xl font-bold uppercase tracking-wider text-[hsl(220,8%,78%)]">
          LASTER INN
        </h1>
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
