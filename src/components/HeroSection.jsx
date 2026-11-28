import { assets, skillGroups } from "../data/portfolio";
import { skillIcons } from "../data/skillIcons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFolderOpen, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { KineticText } from "./KineticText";

const heroSkills = [...skillGroups[0].items.slice(0, 3), skillGroups[1].items[0]];

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-100 px-6 py-16 md:px-10 lg:py-24 dark:bg-slate-950">
      <div className="absolute inset-x-0 top-0 h-px bg-cyan-400/40" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hero-sequence">
          <p style={{ "--hero-order": 0 }} className="mb-4 inline-flex items-center gap-3 rounded-lg border border-cyan-200 bg-white px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700 shadow-sm dark:border-cyan-900 dark:bg-slate-900 dark:text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Founder of Vendora
          </p>
          <h1 style={{ "--hero-order": 1 }} className="kinetic-name mb-4 max-w-3xl text-4xl font-bold leading-tight text-slate-950 md:text-6xl dark:text-white">
            <KineticText className="kinetic-name">Minh Ouddom Panha</KineticText>
          </h1>
          <p style={{ "--hero-order": 2 }} className="mb-5 text-lg font-semibold text-cyan-700 dark:text-cyan-300 md:text-xl">Founder of Vendora <span aria-hidden="true">|</span> ICT Student <span aria-hidden="true">|</span> Aspiring Software Developer</p>
          <p style={{ "--hero-order": 3 }} className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">I’m interested in technology, software development, and entrepreneurship, and I enjoy building practical solutions for everyday needs. I founded Vendora, a Cambodian marketplace connecting buyers and sellers of new and second-hand products.</p>
          <div style={{ "--hero-order": 4 }} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center gap-3 rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white shadow-lg shadow-slate-300 transition duration-300 hover:-translate-y-1 hover:bg-cyan-500 hover:shadow-cyan-200 dark:bg-cyan-400 dark:text-slate-950 dark:shadow-none dark:hover:bg-cyan-300"><FontAwesomeIcon icon={faFolderOpen} aria-hidden="true" /><span>View Projects</span></a>
            <a href="#contact" className="inline-flex items-center gap-3 rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-900 transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-emerald-400 dark:hover:text-emerald-300"><FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" /><span>Contact Me</span></a>
          </div>
          <div style={{ "--hero-order": 5 }} className="mt-8 flex flex-wrap gap-3">
            {heroSkills.map((skill, index) => <span key={skill.name} className={`inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition duration-300 hover:-translate-y-1 ${["hover:border-orange-300", "hover:border-blue-300", "hover:border-yellow-300", "hover:border-cyan-300"][index]} dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200`}><img src={skillIcons[skill.icon]} alt="" aria-hidden="true" className="mr-2 h-5 w-5 object-contain" />{skill.name}</span>)}
          </div>
        </div>
        <div className="hero-photo flex justify-center lg:justify-end">
          <div className="group relative">
            <div className="absolute -inset-4 rounded-full border border-cyan-200 bg-white/70 shadow-2xl shadow-slate-300 transition duration-500 group-hover:-translate-y-2 group-hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/30" />
            <img src={assets.portrait} alt="Minh Ouddom Panha" fetchPriority="high" decoding="async" className="relative h-72 w-72 rounded-full object-cover shadow-2xl ring-8 ring-white transition duration-500 group-hover:scale-105 group-hover:ring-cyan-200 md:h-80 md:w-80 dark:ring-slate-800 dark:group-hover:ring-cyan-900" style={{ objectPosition: "center 32%" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
