import { assets, internship, volunteering } from "../data/portfolio";
import { KineticText } from "./KineticText";
import { ProgramsJoinedSection } from "./ProgramsJoinedSection";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-white px-6 py-16 md:px-10 dark:bg-slate-950">
      <Reveal as="h2" type="heading" className="kinetic-heading mb-10 text-center text-3xl font-bold"><KineticText heading>Experience</KineticText></Reveal>
      <h3 className="mb-8 text-center text-2xl font-bold">Professional Experience &amp; Internships</h3>
      <div className="mx-auto max-w-3xl">
        <Reveal as="article" type="experience" className="overflow-hidden rounded-2xl bg-gray-50 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-800">
          <div className="h-64 overflow-hidden bg-gray-200 md:h-80"><img src={assets.internship} alt="Minh during his technical support internship at the Digital Government Committee" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition duration-500 hover:scale-105" /></div>
          <div className="p-8"><p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300">Internship</p><h3 className="mb-3 text-2xl font-semibold">{internship.role}</h3><p className="text-gray-600 dark:text-slate-300">{internship.description}</p></div>
        </Reveal>
      </div>
      <ProgramsJoinedSection />
      <div className="mt-16">
        <h3 className="mb-10 text-center text-3xl font-bold">Volunteer Work</h3>
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-3">
          {volunteering.map((item, index) => (
            <Reveal as="article" type="experience" delay={index * 75} key={item.name} className="overflow-hidden rounded-2xl bg-gray-50 shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl dark:bg-slate-800">
              <div className="h-48 overflow-hidden bg-gray-200"><img src={item.image} alt={item.alt} loading="lazy" decoding="async" className={`h-full w-full object-cover transition duration-500 hover:scale-110 ${index === 0 ? "scale-105" : ""}`} style={item.position ? { objectPosition: item.position } : undefined} /></div>
              <div className="p-6"><h3 className="mb-3 text-xl font-semibold">{item.name}</h3><p className="text-gray-600 dark:text-slate-300">{item.description}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
