import { assets } from "../data/portfolio";
import { KineticText } from "./KineticText";
import { Reveal } from "./Reveal";

export function ProgramsJoinedSection() {
  return (
    <section id="programs-joined" className="bg-white px-6 py-16 md:px-10 dark:bg-slate-950">
      <Reveal as="h2" type="heading" className="kinetic-heading mb-10 text-center text-3xl font-bold"><KineticText heading>Programs Joined</KineticText></Reveal>
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2">
        {assets.programsJoined.map((program, index) => (
          <Reveal as="article" type="experience" delay={index * 75} key={program.title} className="h-full overflow-hidden rounded-2xl bg-gray-50 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl dark:bg-slate-800">
            <div className="h-56 overflow-hidden bg-gray-200 sm:h-60 md:h-64 lg:h-72">
              <img
                src={program.image}
                alt={program.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
                style={{ objectPosition: program.position }}
              />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="mb-3 text-xl font-semibold md:text-2xl">{program.title}</h3>
              <p className="text-gray-600 dark:text-slate-300">{program.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
