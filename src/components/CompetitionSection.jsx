import { assets } from "../data/portfolio";
import { KineticText } from "./KineticText";
import { Reveal } from "./Reveal";

export function CompetitionSection() {
  return (
    <section id="competition" className="bg-slate-50 px-6 py-16 md:px-10 dark:bg-slate-900">
      <Reveal as="h2" type="heading" className="kinetic-heading mb-10 text-center text-3xl font-bold"><KineticText heading>Competitions</KineticText></Reveal>
      <div className="mx-auto max-w-3xl">
        <Reveal as="article" type="competition" className="overflow-hidden rounded-2xl bg-white text-center shadow-lg transition duration-300 hover:-translate-y-3 hover:shadow-2xl dark:bg-slate-800">
          <div className="h-64 overflow-hidden bg-gray-200"><img src={assets.competition} alt="AI in Education Hackathon event photo" loading="lazy" decoding="async" className="h-full w-full object-cover object-[center_35%] transition duration-500 hover:scale-110" /></div>
          <div className="p-8">
            <h3 className="mb-3 text-2xl font-semibold">AI in Education Hackathon</h3>
            <p className="mb-4 font-medium text-blue-600">Top 3 in Best Educational Technology Innovation</p>
            <p className="text-gray-600 dark:text-slate-300">This competition showcased my ability to apply AI techniques to solve real-world problems in the field of education.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
