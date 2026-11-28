import { assets, skillGroups } from "../data/portfolio";
import { skillIcons } from "../data/skillIcons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDatabase } from "@fortawesome/free-solid-svg-icons";
import { usePointerTilt } from "../hooks/usePointerTilt";
import { KineticText } from "./KineticText";
import { Reveal } from "./Reveal";

const iconImage = (item) => item.image ? assets.skillIcons[item.image] : skillIcons[item.icon];

function SkillTile({ item, compact = false }) {
  const tilt = usePointerTilt(2.4);
  const tileClass = compact
    ? "w-24 rounded-xl bg-gray-100 px-3 py-4 text-center shadow transition duration-300 hover:-translate-y-1 hover:scale-105 dark:bg-slate-700"
    : "w-24 h-28 flex flex-col items-center justify-center rounded-xl bg-gray-100 px-3 py-4 text-center shadow transition duration-300 hover:-translate-y-1 hover:scale-105 dark:bg-slate-700";

  return (
    <Reveal
      as="div"
      type="skill-tile"
      style={tilt.style}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={tileClass}
    >
      {item.image ? (
        <>
          <img src={iconImage(item)} alt={`${item.name} logo`} className={`skill-logo mx-auto mb-2 block object-contain ${compact ? "h-12 w-12" : "h-10 w-10"} ${item.image === "render" ? "render-logo" : ""} ${item.monochrome ? "dark-icon" : ""} ${item.image === "vite" ? "dark:hidden" : ""}`} />
          {item.image === "vite" && <img src={assets.skillIcons.viteDark} alt="" aria-hidden="true" className="mx-auto mb-2 hidden h-12 w-12 object-contain dark:block" />}
        </>
      ) : (
        item.fontAwesome
          ? <FontAwesomeIcon icon={faDatabase} className="mb-2 block text-4xl text-gray-700 dark:text-gray-200" aria-hidden="true" />
          : <img src={skillIcons[item.icon]} alt={`${item.name} logo`} className={`skill-logo mx-auto mb-2 block h-12 w-12 object-contain ${item.monochrome ? "dark-icon" : ""}`} />
      )}
      <p className="font-medium">{item.name}</p>
    </Reveal>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="bg-slate-50 px-6 py-16 md:px-10 dark:bg-slate-900">
      <Reveal as="h2" type="heading" className="kinetic-heading mb-10 text-center text-3xl font-bold"><KineticText heading>Skills</KineticText></Reveal>
      <div className="mx-auto grid max-w-7xl items-start gap-10 md:grid-cols-2">
        {skillGroups.map((group, groupIndex) => (
          <Reveal as="div" type="skill-card" delay={groupIndex * 75} key={group.title} className="rounded-2xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-800">
            <h3 className="mb-5 text-center text-lg font-semibold">{group.title}</h3>
            <div className="flex flex-wrap justify-center gap-5">
              {group.items.map((item) => <SkillTile key={item.name} item={item} compact={groupIndex === 0} />)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
