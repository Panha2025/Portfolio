import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faPaperPlane, faDownload } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faGithub, faLinkedin, faTelegram } from "@fortawesome/free-brands-svg-icons";
import { contact } from "../data/portfolio";
import { createMailtoUrl } from "../utils/contact";
import { KineticText } from "./KineticText";
import { Reveal } from "./Reveal";

const socialIcons = { linkedin: faLinkedin, telegram: faTelegram, facebook: faFacebook };

export function ContactSection({ navigate = (url) => { window.location.href = url; } }) {
  const formRef = useRef(null);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = formRef.current;
    setFeedback("");

    if (!form.checkValidity()) {
      form.reportValidity();
      setFeedback("Please complete each field with a valid email address.");
      return;
    }

    const formData = new FormData(form);
    const values = {
      name: String(formData.get("name")).trim(),
      senderEmail: String(formData.get("email")).trim(),
      subject: String(formData.get("subject")).trim(),
      message: String(formData.get("message")).trim(),
    };

    if (Object.values(values).some((value) => !value)) {
      setFeedback("Please complete all fields before preparing your message.");
      return;
    }

    setFeedback("This site does not send messages directly. Your email app will open with a prepared draft; review it and press Send there.");
    navigate(createMailtoUrl({ ...values, email: contact.email }));
  };

  return (
    <section id="contact" className="bg-slate-950 px-6 py-20 text-slate-100 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <Reveal type="content" className="animate-[fadeInUp_1s_ease-out]">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">Let's Connect</p>
          <Reveal as="h2" type="heading" className="kinetic-heading mb-5 text-3xl font-bold leading-tight md:text-4xl"><KineticText heading>Contact Me</KineticText></Reveal>
          <p className="mb-8 max-w-xl text-lg leading-8 text-slate-300">Have a project, collaboration, or opportunity in mind? Send me a message and I will get back to you.</p>
          <div className="space-y-4">
            <a href={`mailto:${contact.email}`} className="group flex min-w-0 items-center gap-4 rounded-lg border border-slate-800 bg-slate-900/80 p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-slate-900">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-cyan-400 text-lg text-slate-950"><FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /></span>
              <span className="min-w-0"><span className="block text-sm text-slate-400">Email</span><span className="block font-semibold text-white group-hover:text-emerald-200">{contact.email}</span></span>
            </a>
            <a href={`tel:${contact.phone.replaceAll(" ", "")}`} className="group flex min-w-0 items-center gap-4 rounded-lg border border-slate-800 bg-slate-900/80 p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-slate-900">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-400 text-lg text-slate-950"><FontAwesomeIcon icon={faPhone} aria-hidden="true" /></span>
              <span><span className="block text-sm text-slate-400">Phone</span><span className="block font-semibold text-white group-hover:text-emerald-200">{contact.phone}</span></span>
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-lg text-white transition duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:text-emerald-300" aria-label="GitHub profile"><FontAwesomeIcon icon={faGithub} aria-hidden="true" /></a>
            {contact.socialProfiles.map((profile) => <span key={profile.name} className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-lg text-white" role="img" aria-label={`${profile.name} profile link unavailable`} title={`${profile.name} profile link unavailable`}><FontAwesomeIcon icon={socialIcons[profile.icon]} aria-hidden="true" /></span>)}
            <a href={contact.pdfPath} download="Minh_Ouddom_Panha_Portfolio.pdf" className="inline-flex items-center gap-3 rounded-lg bg-emerald-400 px-4 py-3 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-emerald-300"><FontAwesomeIcon icon={faDownload} aria-hidden="true" /><span>Download Portfolio PDF</span></a>
          </div>
        </Reveal>

        <Reveal as="form" type="content" elementRef={(element) => { formRef.current = element; }} onSubmit={handleSubmit} noValidate className="rounded-lg border border-emerald-900/60 bg-slate-900/90 p-6 shadow-2xl shadow-emerald-950/30 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block"><span className="mb-2 block text-sm font-medium text-slate-300">Name</span><input type="text" name="name" autoComplete="name" required aria-required="true" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20" placeholder="Your name" /></label>
            <label className="block"><span className="mb-2 block text-sm font-medium text-slate-300">Email</span><input type="email" name="email" autoComplete="email" required aria-required="true" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20" placeholder="you@example.com" /></label>
          </div>
          <label className="mt-5 block"><span className="mb-2 block text-sm font-medium text-slate-300">Subject</span><input type="text" name="subject" required aria-required="true" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20" placeholder="Project or opportunity" /></label>
          <label className="mt-5 block"><span className="mb-2 block text-sm font-medium text-slate-300">Message</span><textarea name="message" rows="5" required aria-required="true" className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition duration-300 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20" placeholder="Write your message" /></label>
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-emerald-300 sm:w-auto"><FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" /><span>Send Message</span></button>
          <p className="mt-4 text-sm leading-6 text-slate-300" role="status" aria-live="polite">{feedback}</p>
        </Reveal>
      </div>
    </section>
  );
}
