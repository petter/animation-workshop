import { ModalAnimationTask } from "./task";
import { ModalAnimationSolution } from "./solution";
import { AnimationTaskLayout } from "@/components/animation-task-layout";

export default function ModalAnimationPage() {
  return (
    <AnimationTaskLayout
      title="Animer modal"
      description="Oppgaven går ut på å lage en animasjon hvor en modal vises på skjermen når man klikker på en knapp. Backdrop-en skal fade inn med opacity easing, og modal-boksen skal animeres inn med en jevn bevegelse. Modal-boksen skal ha en fin inn-animasjon med scale og y-posisjon."
      taskComponent={<ModalAnimationTask />}
      solutionComponent={<ModalAnimationSolution />}
    />
  );
}
