import { assets } from "../data/portfolio";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { useVendoraGallery } from "../hooks/useVendoraGallery";
import { KineticText } from "./KineticText";
import { Reveal } from "./Reveal";

const captions = [
  "Vendora booth at a university event, photo one",
  "Visitors viewing products at the Vendora booth, photo two",
  "Minh presenting Vendora marketplace products at a booth, photo three",
];

export function VendoraSection() {
  const { galleryRef, bindPhoto, transforms } = useVendoraGallery(assets.vendoraBooth.length);

  return (
    <section id="founder" className="bg-white px-6 py-16 md:px-10 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700 dark:text-cyan-300">Entrepreneurship</p>
          <Reveal as="h2" type="heading" className="kinetic-heading mb-3 text-3xl font-bold text-slate-950 dark:text-white md:text-4xl"><KineticText heading>Founder &amp; Web Developer — Vendora</KineticText></Reveal>
          <p className="text-lg font-medium text-slate-600 dark:text-slate-300">Building a Marketplace for Cambodia</p>
        </div>
        <Reveal type="content" className="rounded-2xl bg-slate-50 p-6 shadow-lg dark:bg-slate-900 md:p-8">
          <p className="mx-auto max-w-4xl text-center text-base leading-8 text-slate-600 dark:text-slate-300">As the founder and web developer of Vendora, I work on building and improving our Cambodian online marketplace while connecting with local businesses and promoting the platform through events and partnerships.</p>
          <div id="vendora-gallery" ref={galleryRef} className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {assets.vendoraBooth.map((photo, index) => (
              <Reveal as="figure" type="gallery" delay={index * 90} key={photo} elementRef={bindPhoto(index)} style={transforms[index] || undefined} className="group overflow-hidden rounded-xl bg-slate-200 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-800">
                <img src={photo} alt={captions[index]} loading="lazy" decoding="async" className="h-64 w-full object-cover transition duration-500 group-hover:scale-105 md:h-72" />
                <figcaption className="sr-only">Vendora booth photo {index + 1} of 3</figcaption>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href="https://vendorakh.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-cyan-500 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"><span>Visit Vendora Website</span><FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
