import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { ContactSection } from "./components/ContactSection";
import { assets, projects, skillGroups } from "./data/portfolio";

afterEach(() => {
  cleanup();
  document.documentElement.classList.remove("dark", "motion-ready");
});

describe("portfolio content and interactions", () => {
  it("renders all original sections, projects, and skills", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Minh Ouddom Panha", level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Founder & Web Developer — Vendora/ })).toBeInTheDocument();
    expect(skillGroups.map((group) => group.title)).toEqual([
      "Programming Languages", "Frameworks & Libraries", "Databases", "Tools & Platforms",
    ]);
    expect(screen.getByText("Teachable Machine")).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(16);
    projects.forEach((project) => expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument());
    expect(screen.getByRole("link", { name: /Download Portfolio PDF/ })).toHaveAttribute("download", "Minh_Ouddom_Panha_Portfolio.pdf");
  });

  it("shows the joined programs in the requested order with their images and descriptions", () => {
    render(<App />);
    const programs = screen.getByRole("heading", { name: "Programs Joined" }).closest("section");
    const cards = within(programs).getAllByRole("article");

    expect(cards).toHaveLength(2);
    expect(within(cards[0]).getByRole("heading", { name: "Entrepreneurship Mentor Development (EMD) Program" })).toBeInTheDocument();
    expect(within(cards[0]).getByText("Participated in mentoring sessions on entrepreneurship, business development, and strategic planning.")).toBeInTheDocument();
    expect(within(cards[0]).getByRole("img")).toHaveAttribute("src", assets.programsJoined[0].image);
    expect(within(cards[1]).getByRole("heading", { name: "Diplomacy Club of AUPP" })).toBeInTheDocument();
    expect(within(cards[1]).getByText("Joined the club to explore diplomacy and international relations.")).toBeInTheDocument();
    expect(within(cards[1]).getByRole("img")).toHaveAttribute("src", assets.programsJoined[1].image);
    const experience = document.getElementById("experience");
    const volunteerHeading = screen.getByRole("heading", { name: "Volunteer Work" });
    expect(experience.contains(programs)).toBe(true);
    expect(programs.compareDocumentPosition(volunteerHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("keeps navigation destinations aligned with the page sections", () => {
    render(<App />);
    const navigation = within(screen.getByRole("navigation"));
    const links = navigation.getAllByRole("link");

    expect(links.map((link) => link.textContent)).toEqual(["My Portfolio", "Home", "Skills", "Projects", "Experience", "Competitions", "Contact"]);
    links.slice(1).forEach((link) => expect(document.getElementById(link.hash.slice(1))).toBeInTheDocument());
  });

  it("toggles the theme and mobile menu through React state", async () => {
    const user = userEvent.setup();
    render(<App />);

    const themeButton = screen.getByRole("button", { name: "Switch to dark mode" });
    await user.click(themeButton);
    expect(document.documentElement).toHaveClass("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toHaveAttribute("aria-pressed", "true");

    const menuButton = screen.getByRole("button", { name: "Open menu" });
    await user.click(menuButton);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("link", { name: "Skills" }));
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("validates contact form values and opens a safely encoded email draft", async () => {
    const user = userEvent.setup();
    const navigate = vi.fn();
    render(<ContactSection navigate={navigate} />);
    const form = screen.getByRole("button", { name: /Send Message/ }).closest("form");

    await user.click(screen.getByRole("button", { name: /Send Message/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Please complete each field");
    expect(navigate).not.toHaveBeenCalled();

    await user.type(within(form).getByLabelText("Name"), "Panha");
    await user.type(within(form).getByLabelText("Email"), "panha@example.com");
    await user.type(within(form).getByLabelText("Subject"), "Hello Portfolio");
    await user.type(within(form).getByLabelText("Message"), "I am interested in your work.");
    await user.click(screen.getByRole("button", { name: /Send Message/ }));

    expect(navigate).toHaveBeenCalledOnce();
    expect(navigate.mock.calls[0][0]).toContain("mailto:minh.ouddompanha@gmail.com");
    expect(navigate.mock.calls[0][0]).toContain("subject=Hello%20Portfolio");
    expect(screen.getByRole("status")).toHaveTextContent("Your email app will open");
  });
});
