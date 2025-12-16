import { SimpleRotationTask } from "./task";
import { SimpleRotationSolution } from "./solution";
import { AnimationTaskLayout } from "@/components/animation-task-layout";

export default function SimpleRotationPage() {
  return (
    <AnimationTaskLayout
      title="Roter firkant ved trykk"
      description="Oppgaven går ut på å lage en animasjon hvor en firkant roterer når man klikker på en knapp. Firkanten skal rotere 90 grader ved hvert klikk, med en jevn animasjon."
      taskComponent={<SimpleRotationTask />}
      solutionComponent={<SimpleRotationSolution />}
    />
  );
}
