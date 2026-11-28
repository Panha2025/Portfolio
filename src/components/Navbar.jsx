import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faMoon, faSun, faXmark } from "@fortawesome/free-solid-svg-icons";
import { navigation } from "../data/portfolio";
import { useNavigation } from "../hooks/useNavigation";
import { useTheme } from "../hooks/useTheme";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { activeSection, indicatorStyle, listRef } = useNavigation(navigation);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 px-4 py-4 shadow-md backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 md:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a href="#home" className="shrink-0 text-xl font-semibold tracking-wide text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300 md:text-2xl">My Portfolio</a>

        <div id="mobile-menu" className={`flex-1 md:block ${menuOpen ? "menu-open" : "hidden"}`}>
          <ul id="primary-navigation" ref={listRef} className="flex flex-col items-center gap-3 rounded-2xl bg-slate-50 p-4 text-center md:flex-row md:flex-nowrap md:justify-center md:gap-5 md:bg-transparent md:p-0 lg:gap-8 dark:bg-slate-800 md:dark:bg-transparent">
            {navigation.map(({ label, href }, index) => (
              <li key={href} style={{ "--menu-order": index }}>
                <a
                  className="group block rounded-lg px-3 py-2 text-lg transition duration-300 hover:-translate-y-0.5 hover:text-cyan-600 dark:hover:text-cyan-300"
                  href={href}
                  aria-current={activeSection === href.slice(1) ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="relative whitespace-nowrap after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-cyan-500 after:transition-all after:duration-300 group-hover:after:w-full">{label}</span>
                </a>
              </li>
            ))}
            <li id="nav-indicator" aria-hidden="true" style={indicatorStyle} />
          </ul>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            id="theme-toggle"
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:rotate-12 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            onClick={(event) => toggleTheme(event.currentTarget)}
          >
            <FontAwesomeIcon icon={isDark ? faSun : faMoon} aria-hidden="true" />
          </button>
          <button
            id="menu-toggle"
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-100 md:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} aria-hidden="true" />
          </button>
        </div>
      </div>
    </nav>
  );
}
