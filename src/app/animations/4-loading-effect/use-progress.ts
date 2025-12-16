import { useEffect, useState } from "react";

export function useProgress() {
  const [internalProgress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsLoading(false);
          return 100;
        }
        return Math.min(prev + 1);
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isLoading]);

  return {
    progress: getNewProgress(internalProgress),
    isLoading,
    reset: () => {
      setProgress(0);
      setIsLoading(false);
    },
    start: () => {
      setProgress(0);
      setIsLoading(true);
    },
  };
}

// Staggered loading effect
function getNewProgress(currentProgress: number): number {
  if (currentProgress < 5) return 0;
  if (currentProgress < 20) return 20;
  if (currentProgress < 35) return 35;
  if (currentProgress < 55) return 55;
  if (currentProgress < 70) return 70;
  if (currentProgress < 85) return 85;
  return 100;
}
