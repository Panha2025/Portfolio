# Minh Ouddom Panha — Portfolio

A responsive, single-page portfolio introducing Minh Ouddom Panha, an ICT student, aspiring software developer, and founder and web developer of Vendora.

## Features

- Responsive navigation with a mobile menu and smooth section anchors
- Light and dark themes
- Skills, six project cards, Vendora founder profile, professional experience, volunteering, competitions, and contact details
- Direct download of a portfolio PDF
- Contact form that opens a prefilled email in the visitor's email application; the static site does not send or store messages

## Technology

The website is built with HTML, Tailwind CSS via CDN, and browser JavaScript. It uses Font Awesome and Devicon for icons. A Python script creates the downloadable PDF with ReportLab and Pillow.

## Run locally

Open `index.html` with VS Code Live Server. The included workspace setting uses the project root on port `5501`:

<http://127.0.0.1:5501/index.html>

No build step is required for the website. To regenerate the PDF after updating its source content or photos, install the Python dependencies and run the generator:

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r scripts/requirements-pdf.txt
python3 scripts/generate_portfolio_pdf.py
```

The generated file is `files/Minh_Ouddom_Panha_Portfolio.pdf`. Keep the `DATA` content in `scripts/generate_portfolio_pdf.py` aligned with `index.html` when editing the portfolio.

## Live site

<https://panha2025.github.io/Portfolio/>

## Repository

<https://github.com/Panha2025/Portfolio>
