export const site = {
  name: "Tarun Joshi",
  role: "Full Stack Engineer",
  location: "Dehradun, Uttarakhand, India",
  tagline:
    "Full Stack Engineer building production systems with TypeScript, Node.js, NestJS, and React.",
  about:
    "Full Stack Engineer with 3.5+ years of experience building and scaling production systems using TypeScript, Node.js and React. Experienced in backend architecture, payment integrations, distributed systems and high-volume platforms serving millions of users.",
  url: "https://blueprint-portfolio-alpha.vercel.app" as string | null,
  email: "tjocz26@gmail.com",
  socials: {
    github: "https://github.com/MrHacker26",
    linkedin: "https://linkedin.com/in/tarun-joshi26",
  },
  statusPills: ["TypeScript", "Node.js", "NestJS", "React"],
  cta: {
    viewProjects: "View Projects",
    tryBenches: "Try the benches",
    readCaseStudy: "Case study",
    backToProjects: "All projects",
  },
  hero: {
    frame: "hero.blueprint",
    widthMark: "1440",
    heightMark: "900",
    origin: "0,0",
    nodes: ["TypeScript", "Node.js", "NestJS", "React"],
  },
  sections: [
    { id: "experience", label: "Experience", inNav: true },
    { id: "projects", label: "Projects", inNav: true },
    { id: "skills", label: "Skills", inNav: true },
    { id: "playground", label: "Playground", inNav: true },
    { id: "contact", label: "Contact", inNav: true },
  ],
  chrome: {
    navKicker: "nav.index",
    buildStages: [
      { threshold: 0.2, label: "Compiling..." },
      { threshold: 0.5, label: "Linking..." },
      { threshold: 0.8, label: "Optimizing..." },
      { threshold: 1, label: "Build Complete." },
    ],
    loading: "Compiling...",
    notFound: {
      code: "404",
      title: "Route not found",
      body: "This path is not in the build.",
      action: "Back to index",
    },
  },
  seo: {
    title: "Tarun Joshi, Full Stack Engineer",
    description:
      "Full Stack Engineer with 3.5+ years building production systems with TypeScript, Node.js, NestJS, and React.",
    ogImage: "/og.png",
  },
  a11y: {
    skipToContent: "Skip to content",
    primaryNav: "Primary",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Navigate",
    buildProgress: "Build progress",
    liveStatus: "Live status",
    blueprintCard: "Blueprint frame",
    experienceNotes: "Engineering notes",
    skillLevel: "Proficiency",
    projectHero: "Project capture",
    architectureFlow: "Architecture flow",
    copyEmail: "Copy email",
    commandPalette: "Command palette",
    openCommand: "Open command palette",
    openCapture: "View capture",
    previousCapture: "Previous capture",
    nextCapture: "Next capture",
    closeCapture: "Close preview",
    capturePreview: "Capture preview",
    loadingCapture: "Loading capture",
  },
  projectStatus: {
    shipped: "Shipped",
    "in-progress": "In progress",
    private: "Private",
  },
  projects: {
    capturePending: "Capture pending",
    privateCapture: "Not pictured",
    schematicCaption: "Schematic. Not a production capture.",
    privateGallery: "Captures stay off the record.",
    architectureLabel: "Architecture",
    architecturePending: "Diagram in the next pass.",
    privateNote:
      "Sanitized write-up. Internal systems, datasets, and credentials stay off this page.",
    galleryLabel: "Gallery",
    sourceLabel: "Links",
  },
  contact: {
    intro:
      "Email is the fastest path. GitHub and LinkedIn if you want the paper trail.",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
    pending: "Coming Soon",
  },
  playground: {
    hint: "Two live benches. Fail closed on dates. Fail silent on unknown rumble.",
  },
  command: {
    placeholder: "Search the system...",
    empty: "No match.",
    hotkey: "⌘K",
    kicker: "cmd.palette",
    footerEsc: "esc",
    groups: {
      navigate: "Navigate",
      projects: "Projects",
      skills: "Skills",
    },
  },
} as const;

export const navItems = site.sections.filter((section) => section.inNav);

export const navIds = navItems.map((item) => item.id);

export function sectionHref(id: string) {
  return `/#${id}`;
}

export function sectionLabel(id: (typeof site.sections)[number]["id"]) {
  const section = site.sections.find((item) => item.id === id);
  return section?.label ?? id;
}

export function siteInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function getBuildStage(progress: number) {
  const p = Math.min(1, Math.max(0, progress));
  return (
    site.chrome.buildStages.find((stage) => p < stage.threshold) ??
    site.chrome.buildStages[site.chrome.buildStages.length - 1]
  );
}
