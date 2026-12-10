export type Project = {
  slug: string;
  title: string;
  summary: string;
  org: string;
  period: string;
  stack: string[];
  link?: { label: string; href: string };
  context: string;
  built: string[];
  hardPart: string;
  outcome: string;
  related?: { notes?: string[]; lab?: string[] };
};

export const projects: Project[] = [
  {
    slug: "staff-portal-components",
    title: "Staff Portal & Client Portal component libraries",
    summary: "Owning two large monorepos and the component libraries product teams build features from.",
    org: "Toptal",
    period: "2020 — 2026",
    stack: ["React", "TypeScript", "Apollo GraphQL", "Storybook", "Monorepo"],
    context:
      "Staff Portal is the tool thousands of Toptal staff use for recruitment, client acquisition and matching. Client Portal is where clients work with Toptal. Both are monorepos with many teams shipping into them at once.",
    built: [
      "Owned and developed both portals end to end, from architecture decisions to day-to-day feature work.",
      "Built and maintained the component libraries behind them, so teams compose new features from shared, consistent building blocks instead of one-off UI.",
      "Documented components in Storybook so designers, PMs and engineers could review behaviour in isolation.",
    ],
    hardPart:
      "A shared library is only useful if teams choose it over writing their own. That means APIs that are hard to misuse, components that cover the awkward real-world cases, and a release process that never surprises the people depending on you.",
    outcome:
      "Product teams across a 30+ person, multi-timezone organisation could ship features that looked and behaved consistently across Toptal's products, without coordinating every detail synchronously.",
    related: {
      notes: ["component-libraries-are-products", "visual-tests-are-contracts"],
      lab: ["type-scale"],
    },
  },
  {
    slug: "agentic-auto-merge",
    title: "Guardrails for auto-merging agent pull requests",
    summary: "Letting AI agents' pull requests merge on their own — and measuring when that's safe.",
    org: "Toptal",
    period: "2025 — 2026",
    stack: ["GitHub Actions", "AI agents", "CI/CD"],
    context:
      "Agents can open pull requests far faster than people can review them. Without a policy, review becomes the bottleneck; with a careless one, it becomes a risk.",
    built: [
      "Developed guardrails that decide whether an agent's pull request can be merged automatically.",
      "Measured the risk of auto-merging so the policy is based on evidence rather than trust.",
    ],
    hardPart:
      "Deciding what 'safe' means in a way a machine can check, and keeping the guardrails strict enough to trust without making them so strict that nothing ever qualifies.",
    outcome:
      "A path for low-risk agent changes to ship without waiting on a human, while anything outside the guardrails still goes through normal review.",
    related: { notes: ["guardrails-before-auto-merge"] },
  },
  {
    slug: "intent-driven-ui",
    title: "Intent-driven interfaces",
    summary: "Prototyping UI for the agentic era: state what you want, confirm it on a structured screen.",
    org: "Toptal",
    period: "2025 — 2026",
    stack: ["React", "TypeScript", "LLMs", "Generative UI"],
    context:
      "Menus and forms make people translate their goal into the app's structure. Chat flips that, but free text alone is hard to trust for anything consequential.",
    built: [
      "Prototyped interactions where a user states what they want by chat or voice, and the app answers with a structured UI to review and confirm.",
      "Explored this as an alternative to traditional menu-and-form interfaces, inspired by generative-UI work such as hashbrown.dev.",
    ],
    hardPart:
      "Making the structured confirmation feel like a natural continuation of the conversation, while keeping every field the model filled in visible and editable.",
    outcome:
      "A working pattern — intent in, structured confirmation out — that keeps people in control of what an agent is about to do.",
    related: { notes: ["intent-then-confirm"], lab: ["intent-to-ui"] },
  },
  {
    slug: "developer-experience",
    title: "Developer-experience task force",
    summary: "Faster CI, parallel tests and a monorepo migration for many teams at once.",
    org: "Toptal",
    period: "2020 — 2026",
    stack: ["GitHub Actions", "Jest", "Monorepos"],
    context:
      "As the platform grew, the time engineers spent waiting on CI and wrestling with repository structure grew with it.",
    built: [
      "Optimised CI/CD in GitHub Actions by caching workflow results.",
      "Split and parallelised test runs.",
      "Migrated a repository from a monolith to a monorepo.",
      "Orchestrated A/B testing.",
    ],
    hardPart:
      "Changing the ground other teams stand on without stopping them: every improvement had to land incrementally, alongside everyone's normal work.",
    outcome:
      "Shorter feedback loops and a repository structure that scaled with the number of teams contributing to it.",
    related: { notes: ["cache-the-work-not-the-wait"] },
  },
  {
    slug: "picasso",
    title: "Picasso — open-source React components",
    summary: "Contributions to Toptal's open-source design system.",
    org: "Toptal · Open source",
    period: "2020 — 2022",
    stack: ["React", "TypeScript", "Storybook", "Happo"],
    link: { label: "github.com/toptal/picasso", href: "https://github.com/toptal/picasso" },
    context: "Picasso is the React component library behind Toptal's products, developed in the open.",
    built: [
      "Built TimePicker, Autocomplete and CheckboxGroup components.",
      "Wrote Storybook stories and Happo visual regression tests to keep them honest over time.",
    ],
    hardPart:
      "Inputs like time pickers and autocompletes are where accessibility, keyboard behaviour and edge cases pile up — and in a public library, every one of them is somebody's bug report.",
    outcome: "Components used across Toptal's products and available to anyone building with Picasso.",
    related: { notes: ["visual-tests-are-contracts"] },
  },
  {
    slug: "singapore-art-museum",
    title: "Singapore Art Museum website",
    summary: "Animations and interactions for a national museum's website.",
    org: "Sutrix Solutions",
    period: "2016 — 2017",
    stack: ["HTML", "CSS", "JavaScript"],
    link: { label: "singaporeartmuseum.sg", href: "https://www.singaporeartmuseum.sg/" },
    context: "A museum website has to feel as considered as the work it shows.",
    built: ["As a key project member, built many of the site's animations and interactions."],
    hardPart:
      "Motion that supports the art rather than competing with it, and still performs on modest devices.",
    outcome: "A site that carries the museum's identity through how it moves, not just how it looks.",
    related: { notes: ["from-designer-to-engineer"] },
  },
  {
    slug: "mtl-smile-plus",
    title: "MTL Smile Plus",
    summary: "An insurance app digitising coverage, claims and payments.",
    org: "Aleph Labs",
    period: "2017 — 2018",
    stack: ["React Native", "React"],
    link: { label: "App Store", href: "https://apps.apple.com/app/mtl-smile/id1440560140" },
    context:
      "Insurance is full of paperwork. The goal was to let customers check coverage, file claims and pay from their phone.",
    built: [
      "Set up and led the frontend team from the very start of the project.",
      "Built the React Native app and its React web version, reviewed the team's code, and worked with the client to adjust features around technical and time constraints.",
    ],
    hardPart:
      "Leading a team and shaping scope with the client at the same time as building the foundations everyone else would build on.",
    outcome:
      "A shipped app that brings the insurance experience — coverage to claims to payments — onto mobile.",
  },
  {
    slug: "gigi",
    title: "Gigi fashion platform",
    summary: "Social shopping: two React Native apps and a React web store.",
    org: "Gigi",
    period: "2018 — 2021",
    stack: ["React Native", "React", "Node.js"],
    link: { label: "App Store", href: "https://apps.apple.com/vn/app/gigi/id1462379815" },
    context: "A fashion platform combining online shopping with shopping together with friends.",
    built: [
      "Built and maintained two React Native mobile apps, a React web store and Node.js services.",
      "Worked with the team on features and on technical and business problems, and helped test the apps.",
    ],
    hardPart: "Keeping three clients coherent on a platform whose direction changed quickly.",
    outcome: "Mobile apps and a web store that let people shop socially across devices.",
  },
  {
    slug: "pise",
    title: "PISE — physics e-learning",
    summary: "Exploring physics theories through analysed experiment videos.",
    org: "Ho Chi Minh City University of Pedagogy",
    period: "Side project",
    stack: ["JavaScript", "Web"],
    link: { label: "github.com/hweeTan/phys-ise", href: "https://github.com/hweeTan/phys-ise" },
    context:
      "Built for the university's physics department to help students connect theory with what actually happens in an experiment.",
    built: [
      "An e-learning web app where students explore physics theories through analysed experiment videos.",
    ],
    hardPart: "Turning video of a real experiment into data students can reason about.",
    outcome:
      "A teaching tool for the physics department, and the inspiration for the pendulum on this site's lab bench.",
    related: { lab: ["pendulum"] },
  },
];

export const featuredProjectSlugs = ["staff-portal-components", "agentic-auto-merge", "intent-driven-ui"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
