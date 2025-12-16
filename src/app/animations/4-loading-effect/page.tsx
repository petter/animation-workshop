import { LoadingEffectTask } from "./task";
import { LoadingEffectSolution } from "./solution";
import { AnimationTaskLayout } from "@/components/animation-task-layout";

export default function LoadingEffectPage() {
  return (
    <AnimationTaskLayout
      title="Loading-effekt"
      description="Oppgaven går ut på å lage en loading-effekt hvor teksten 'LASTER INN' fylles fra venstre til høyre med en mer mettet blå farge etter hvert som loading-progressen øker. Teksten skal starte med lav metning (desaturert blå) og fylles med høy metning (mettet blå) med en 'jaggid' (stepped/blocky) fyllingseffekt."
      taskComponent={<LoadingEffectTask />}
      solutionComponent={<LoadingEffectSolution />}
    />
  );
}
