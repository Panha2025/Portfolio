import portfolioPdf from "../../files/Minh_Ouddom_Panha_Portfolio.pdf?url";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const image = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export const assets = {
  portrait: image("professional-pic.webp"),
  vendoraBooth: [
    image("vendora-booth-1.webp"),
    image("vendora-booth-2.webp"),
    image("vendora-booth-3.webp"),
  ],
  competition: image("competition.webp"),
  internship: image("internship-dgc.webp"),
  programsJoined: [
    {
      title: "Entrepreneurship Mentor Development (EMD) Program",
      description: "Participated in mentoring sessions on entrepreneurship, business development, and strategic planning.",
      image: image("emd-program.webp"),
      alt: "Participants at the Entrepreneurship Mentor Development Program gathered for a group photo",
      position: "center 55%",
    },
    {
      title: "Diplomacy Club of AUPP",
      description: "Joined the club to explore diplomacy and international relations.",
      image: image("diplomacy-club-aupp.webp"),
      alt: "Members of the Diplomacy Club of AUPP posing with the ASEAN emblem behind them",
      position: "center 48%",
    },
  ],
  skillIcons: {
    vite: image("vite.svg"),
    viteDark: image("vite-dark.svg"),
    streamlit: image("streamlit.svg"),
    render: image("render.svg"),
    cloudinary: image("cloudinary.svg"),
    "teachable-machine": image("teachable-machine.png"),
  },
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Competitions", href: "#competition" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    items: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "C++", icon: "cpp" },
      { name: "PHP", icon: "php" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      { name: "React", icon: "react" },
      { name: "Laravel", icon: "laravel" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Vite", icon: "vite", image: "vite" },
      { name: "Streamlit", icon: "streamlit", image: "streamlit" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Supabase", icon: "supabase" },
      { name: "IndexedDB", icon: "database", fontAwesome: true },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github", monochrome: true },
      { name: "VS Code", icon: "vscode" },
      { name: "Figma", icon: "figma" },
      { name: "Vercel", icon: "vercel", monochrome: true },
      { name: "Render", icon: "render", image: "render" },
      { name: "Cloudinary", icon: "cloudinary", image: "cloudinary" },
      { name: "Cloudflare", icon: "cloudflare" },
      { name: "Google Colab", icon: "colab" },
      { name: "Jupyter Notebook", icon: "jupyter" },
      { name: "Teachable Machine", icon: "teachable-machine", image: "teachable-machine" },
    ],
  },
];

export const projects = [
  {
    title: "Vendora — Cambodian Online Marketplace",
    description: "A marketplace for buying and selling new and second-hand products in Cambodia.",
    image: image("vendora-website.webp"),
    alt: "Vendora Cambodian marketplace website preview",
    href: "https://vendorakh.com",
    action: "Visit Website",
    icon: faArrowUpRightFromSquare,
  },
  {
    title: "Student Management System",
    description: "A web application for managing student records and information.",
    image: image("student-management.webp"),
    alt: "Student Management System dashboard preview",
    href: "https://github.com/Panha2025/Student-Management-System",
    action: "GitHub",
    icon: faGithub,
  },
  {
    title: "MyPlanner — Smart Schedule & Task Manager",
    description: "A smart planner for managing tasks, schedules, and reminders.",
    image: image("myplanner.webp"),
    alt: "MyPlanner schedule and task manager preview",
    href: "https://github.com/Panha2025/Schedule_Tracker",
    action: "GitHub",
    icon: faGithub,
  },
  {
    title: "Bank Management System",
    description: "A comprehensive solution for managing banking operations and customer data.",
    image: image("bank-management.webp"),
    alt: "Bank Management System project preview",
    href: "https://github.com/Panha2025/Bank_Management",
    action: "GitHub",
    icon: faGithub,
  },
  {
    title: "AI-Sign Language Translator",
    description: "A machine learning-based application for translating sign language to text and vice versa.",
    image: image("sign-language-translator.webp"),
    alt: "AI Sign Language Translator project preview",
    href: "https://github.com/Panha2025/AI-SignLanguage-Detector",
    action: "GitHub",
    icon: faGithub,
  },
  {
    title: "Movie-ChatBOT",
    description: "A real-time chatbot application for movie recommendations.",
    image: image("movie-chatbot.webp"),
    alt: "Movie ChatBOT project preview",
    href: "https://github.com/Panha2025/Movies-Chatbot",
    action: "GitHub",
    icon: faGithub,
  },
];

export const volunteering = [
  { name: "AIESEC Cambodia", description: "Responsible for the Out-Going-Exchange program.", image: image("aiesec.webp"), alt: "AIESEC Cambodia volunteer work", position: "47% 65%" },
  { name: "CamTESOL", description: "Provided technical support and facilitation services.", image: image("camtesol.webp"), alt: "CamTesol volunteer work" },
  { name: "Digital Government Forum", description: "Represented the AUPP booth to showcase new technologies.", image: image("digital-government-forum.webp"), alt: "Digital Government Forum volunteer work" },
  { name: "Expert Education", description: "Provided translation and consultation services.", image: image("expert-education.webp"), alt: "Expert Education volunteer work", position: "center 20%" },
  { name: "AMS BridgeBlue", description: "Provided translation and consultation services.", image: image("ams-bridgeblue.webp"), alt: "AMS BridgeBlue volunteer work" },
  { name: "ACE Graduation", description: "Provided support for the graduation ceremony.", image: image("ace-graduation.webp"), alt: "ACE Graduation volunteer work", position: "center 20%" },
];

export const contact = {
  email: "minh.ouddompanha@gmail.com",
  phone: "017 523 550",
  github: "https://github.com/Panha2025",
  socialProfiles: [
    { name: "LinkedIn", icon: "linkedin", href: null },
    { name: "Telegram", icon: "telegram", href: null },
    { name: "Facebook", icon: "facebook", href: null },
  ],
    pdfPath: portfolioPdf,
};

export const internship = {
  role: "Technical Support Intern — Digital Government Committee",
  description: "Worked as a Technical Support Intern at the Digital Government Committee, assisting with the DG Super App project and supporting technical operations to help improve digital government services.",
};
