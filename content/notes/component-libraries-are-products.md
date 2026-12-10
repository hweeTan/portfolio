---
title: Component libraries are products
summary: Your users are other engineers, and they can always choose to write their own.
stage: shipped
planted: 2024-05-20
tended: 2026-09-14
tags: [design-systems, react]
---

Building the component libraries behind Staff Portal and Client Portal taught me to treat a library like any other product: it has users, those users have alternatives, and adoption has to be earned.

The alternative is always the same — a team writes its own one-off component because it's faster *today*. Every time that happens the product gets a little less consistent, and the next team has one more thing to copy.

## What earns adoption

- **APIs that are hard to misuse.** A prop that only makes sense in combination with another prop is a bug report waiting to happen.
- **Cover the awkward cases.** Teams rarely abandon a library over the happy path. They leave over the loading state, the very long name, the disabled-but-explain-why button.
- **No surprises on upgrade.** If updating the library is scary, teams pin old versions, and now you maintain several libraries.
- **Documentation you can play with.** Storybook stories double as a living spec that designers and PMs can review without running the app.

## The library is a conversation

The best changes to the libraries I've worked on came from teams who *almost* used a component and then didn't. Treating that as feedback rather than as misuse is most of the job.

Related: [[visual-tests-are-contracts]], and the [type scale](/lab/type-scale) experiment for the smallest version of the idea.
