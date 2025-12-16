import Link from "next/link";

interface AnimationTask {
  id: string;
  title: string;
  description: string;
  path: string;
}

const tasks: AnimationTask[] = [
  {
    id: "1",
    title: "Roter firkant ved trykk",
    description:
      "Oppgaven går ut på å lage en animasjon hvor en firkant roterer når man klikker på en knapp. Firkanten skal rotere 90 grader ved hvert klikk, med en jevn animasjon.",
    path: "/animations/1-roter-firkant-ved-trykk",
  },
  {
    id: "2",
    title: "Animer modal",
    description:
      "Oppgaven går ut på å lage en animasjon hvor en modal vises på skjermen når man klikker på en knapp. Backdrop-en skal fade inn med opacity easing, og modal-boksen skal animeres inn med en jevn bevegelse.",
    path: "/animations/2-animer-modal",
  },
  {
    id: "3",
    title: "Animer tall",
    description:
      "Oppgaven går ut på å lage en animasjon hvor tallene scroller/animerer seg til en ny verdi når man klikker på en knapp. Når knappen trykkes skal 'inntekt' øke med et tilfeldig tall mellom 1 og 1000.",
    path: "/animations/3-animer-tall",
  },
  {
    id: "4",
    title: "Loading-effekt",
    description:
      "Oppgaven går ut på å lage en loading-effekt hvor teksten 'LASTER INN' fylles fra venstre til høyre med en mer mettet blå farge etter hvert som loading-progressen øker.",
    path: "/animations/4-loading-effect",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gray-950 p-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold mb-4 text-white">
            Animasjons-oppgaver
          </h1>
          <p className="text-lg text-gray-400">
            Velg en oppgave for å begynne å øve på animasjoner
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {tasks.map((task) => (
            <Link
              key={task.id}
              href={task.path}
              className="bg-white rounded-2xl p-6 shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 font-bold text-lg">
                  {task.id}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold mb-2 text-gray-900">
                    {task.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {task.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
