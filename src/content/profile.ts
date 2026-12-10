export const profile = {
  name: "Huy Tran",
  role: "Senior Frontend Engineer",
  focus: "Design systems, developer experience & agentic workflows",
  location: "Tampere, Finland",
  availability: "Remote",
  email: "hwee.haha@gmail.com",
  links: {
    github: "https://github.com/hweeTan",
    linkedin: "https://www.linkedin.com/in/huy-tran-67382815a/",
    behance: "https://www.behance.net/hweehaha",
  },
  intro:
    "I build the shared building blocks other engineers compose products from — component libraries, the tooling around them, and lately the guardrails that let AI agents ship safely.",
  bio: [
    "I'm a senior frontend engineer with about ten years of building for the web in JavaScript and TypeScript. I started out as a digital designer and moved into development, which still shapes how I work: I care about the last pixel and the last keystroke in the tools I build.",
    "At Toptal I owned Staff Portal and Client Portal — large monorepos used by thousands of staff — and built the component libraries behind them so product teams could compose features from shared, consistent parts. On a developer-experience task force I worked on CI/CD, testing and repository structure for other engineers.",
    "More recently I've been building agentic workflows, including guardrails that let agents' pull requests merge automatically, and prototyping what interfaces look like when users state intent instead of navigating menus.",
  ],
  now: "Prototyping intent-driven interfaces — say what you want, confirm it on a structured UI — and the guardrails that let agents merge their own work.",
  experience: [
    {
      role: "Senior Frontend Engineer",
      org: "Toptal · Core Team",
      place: "Remote",
      period: "2020 — 2026",
      points: [
        "Owned Staff Portal and Client Portal, monorepos used by thousands of staff for recruitment, client acquisition and matching. React, TypeScript, Apollo GraphQL.",
        "Built and maintained the component libraries behind both portals so product teams could build features from shared, consistent components.",
        "Contributed to Picasso, Toptal's open-source React library: TimePicker, Autocomplete, CheckboxGroup, Storybook stories and Happo visual regression tests.",
        "Developer-experience task force: cached CI workflow results in GitHub Actions, split and parallelised test runs, migrated a monolith to a monorepo, orchestrated A/B testing.",
        "Built guardrails that let AI agents' pull requests merge automatically, and measured the risk of auto-merging.",
        "Prototyped intent-driven interaction: users state what they want by chat or voice and confirm it on a structured UI.",
        "Interviewed candidates; worked asynchronously in a global team of 30+ engineers, PMs and designers.",
      ],
    },
    {
      role: "Senior Frontend Developer",
      org: "Toptal · Freelance",
      place: "Remote",
      period: "2019 — 2020",
      points: [
        "Built and maintained internal web applications with React, TypeScript and Apollo GraphQL through the Toptal network.",
      ],
    },
    {
      role: "Front-end & Node.js Developer",
      org: "Gigi",
      place: "Singapore · Remote, part-time",
      period: "2018 — 2021",
      points: [
        "Built and maintained the platform's mobile apps and websites with React Native, React and Node.js on a fast-changing product.",
      ],
    },
    {
      role: "Front-end Developer & Team Lead",
      org: "Aleph Labs",
      place: "Bangkok, Thailand",
      period: "2017 — 2018",
      points: [
        "Led the frontend team building a React Native app and its React web version; reviewed code and worked with the client to shape features around constraints.",
      ],
    },
    {
      role: "Front-end Developer",
      org: "Sutrix Solutions",
      place: "Ho Chi Minh City, Vietnam",
      period: "2016 — 2017",
      points: [
        "Built responsive websites and hybrid apps with HTML, CSS, jQuery and React; wrote reusable jQuery plugins shared across projects.",
      ],
    },
  ],
  skills: [
    {
      group: "Languages & frameworks",
      items: ["TypeScript", "JavaScript", "React", "React Native", "Node.js", "Vue.js", "HTML", "CSS"],
    },
    { group: "Data", items: ["GraphQL", "Apollo"] },
    {
      group: "Tooling & testing",
      items: [
        "Storybook",
        "Happo",
        "Jest",
        "Testing Library",
        "Webpack",
        "Vite",
        "Monorepos",
        "GitHub Actions",
      ],
    },
    { group: "AI", items: ["Claude", "Cursor", "Agentic workflows"] },
    { group: "Design", items: ["UI & visual design"] },
  ],
  education: {
    degree: "Bachelor of Multimedia Design",
    school: "RMIT University, Ho Chi Minh City",
    period: "2012 — 2015",
  },
  languages: ["Vietnamese", "English"],
} as const;
