export type Experiment = {
  slug: string;
  title: string;
  summary: string;
  howItWorks: string;
  tags: string[];
  hidden?: boolean;
  relatedNote?: string;
  relatedProject?: string;
};

export const experiments: Experiment[] = [
  {
    slug: "intent-to-ui",
    title: "Intent → UI",
    summary:
      "Type what you want in plain words. The bench turns it into a structured form you can check before anything happens.",
    howItWorks:
      "A small rule-based parser pulls out the action, the people, the day, the time and the duration, and highlights where each came from in your sentence. In a real product a language model does the extraction; the point of the pattern is what happens after — every field is visible and editable before you confirm.",
    tags: ["Agentic UI", "Forms"],
    relatedNote: "intent-then-confirm",
    relatedProject: "intent-driven-ui",
  },
  {
    slug: "pendulum",
    title: "Pendulum",
    summary:
      "A simple pendulum you can drag, retune and take to the Moon. Measured period versus the textbook formula.",
    howItWorks:
      "The angle is integrated numerically every frame from θ″ = −(g / L)·sin θ − c·θ′. The small-angle formula T = 2π√(L/g) is shown next to the measured period, so you can watch them drift apart as the swing gets wider.",
    tags: ["Physics", "Canvas"],
    relatedProject: "pise",
  },
  {
    slug: "type-scale",
    title: "Type scale",
    summary:
      "Pick a base size and a ratio and get a modular type scale, previewed live and ready to copy as design tokens.",
    howItWorks:
      "Each step is base × ratioⁿ, rounded to a quarter pixel. It's the smallest useful piece of a design system: one decision that produces many consistent ones.",
    tags: ["Design systems", "Tokens"],
    relatedNote: "component-libraries-are-products",
    relatedProject: "staff-portal-components",
  },
  {
    slug: "drafting-table",
    title: "Drafting table",
    summary: "A blueprint sketchpad that snaps to an 8-point grid and dimensions everything you draw.",
    howItWorks:
      "Drag to draw boxes. Every edge snaps to the grid, every box is labelled with its size, and the CSS for your layout is written out as you go. It's the same grid the rest of this site is built on.",
    tags: ["Layout", "Canvas"],
    hidden: true,
  },
];

export function getExperiment(slug: string) {
  return experiments.find((e) => e.slug === slug);
}
