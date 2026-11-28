import { projects } from "../data/portfolio";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { usePointerTilt } from "../hooks/usePointerTilt";
import { KineticText } from "./KineticText";
import { Reveal } from "./Reveal";

function ProjectCard({ project, index }) {
  const tilt = usePointerTilt(4);
  const interactive = index < 3;

  return (
    <Reveal
      as="article"
      type="project"
      delay={index * 90}
      style={tilt.style}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={`project-card flex flex-col overflow-hidden rounded-2xl bg-gray-50 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-800 ${interactive ? "group" : ""}`}
    >
      <div className="aspect-[16/10] overflow-hidden bg-gray-200"><img src={project.image} alt={project.alt} loading="lazy" decoding="async" className={`h-full w-full object-cover transition duration-500 ${interactive ? "group-hover:scale-105" : "hover:scale-105"}`} /></div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-3 text-xl font-semibold">{project.title}</h3>
        <p className="mb-4 flex-1 leading-7 text-gray-600 dark:text-slate-300">{project.description}</p>
        <a href={project.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-3 font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-gray-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"><FontAwesomeIcon icon={project.icon} aria-hidden="true" /><span>{project.action}</span></a>
      </div>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-white px-6 py-16 md:px-10 dark:bg-slate-950">
      <Reveal as="h2" type="heading" className="kinetic-heading mb-10 text-center text-3xl font-bold"><KineticText heading>Projects</KineticText></Reveal>
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
      </div>
    </section>
  );
}
