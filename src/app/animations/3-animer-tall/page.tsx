import { AnimationTaskLayout } from "@/components/animation-task-layout";
import { NumberCounterSolution } from "./solution";
import { NumberCounterTask } from "./task";

export default function NumberCounterPage() {
  return (
    <AnimationTaskLayout
      title="Animer tall"
      description="Oppgaven går ut på å lage en animasjon hvor tallene scroller/animerer seg til en ny verdi når man klikker på en knapp. Når knappen trykkes skal 'inntekt' øke med et tilfeldig tall mellom 1 og 1000, og tallene skal animere seg jevnt til den nye verdien."
      taskComponent={<NumberCounterTask />}
      solutionComponent={<NumberCounterSolution />}
    />
  );
}
