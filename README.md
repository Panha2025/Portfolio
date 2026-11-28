# Minh Ouddom Panha — Portfolio

A responsive, single-page portfolio for Minh Ouddom Panha, an ICT student, aspiring software developer, and founder and web developer of Vendora.

## Features

- Portfolio sections for Vendora, skills, six projects, experience, volunteering, competitions, and contact information
- Responsive navigation, smooth scrolling, scroll reveals, and light and dark themes
- Downloadable portfolio PDF and a contact form that opens a prefilled email in the visitor's email application
- GitHub Pages deployment from the `main` branch through GitHub Actions

The site is static. The contact form does not send or store messages on a server.

## Built with

React and JavaScript (JSX), Vite, Tailwind CSS, Font Awesome, and Devicon. The downloadable PDF is maintained in `files/`; its optional Python generator and requirements are in `scripts/`.

## Run locally

Requirements: Node.js 22.12+ or 24+ and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To verify the production build locally:

```sh
npm test
npm run lint
npm run build
npm run preview
```

Vite builds the site into `dist/`. The configured base path is `/Portfolio/`, matching the GitHub Pages project-site URL.

## Update the portfolio

- Edit section content in `src/data/portfolio.js` and components in `src/components/`.
- Edit interactions in `src/hooks/`, and site styles in `src/styles.css`.
- Optimized website images and public files are under `public/`. Original assets remain in their existing project folders.
- The downloadable PDF is in `files/Minh_Ouddom_Panha_Portfolio.pdf`. To regenerate it after changing its source data or photos, install `scripts/requirements-pdf.txt` in a Python environment and run `python3 scripts/generate_portfolio_pdf.py`.

## Links

- Live site: <https://panha2025.github.io/Portfolio/>
- Repository: <https://github.com/Panha2025/Portfolio>
