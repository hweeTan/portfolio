---
title: Guardrails before auto-merge
summary: Letting agents merge their own pull requests is a policy problem before it's a tooling problem.
stage: prototype
planted: 2026-03-04
tended: 2026-11-18
tags: [agents, ci, process]
---

Agents can open pull requests faster than any team can review them. At some point the review queue, not the agent, becomes the thing that limits how much gets done. The obvious next step is to let some of those pull requests merge on their own. The less obvious part is deciding *which* ones.

## Start from the question, not the tool

"Can this agent's PR merge without a human?" is really three smaller questions:

1. **Is the change inside a boundary we've agreed on?** Which files, which packages, how large a diff.
2. **Did the checks that matter actually run, and pass?** Not just "CI is green", but "the tests that cover this area ran".
3. **What happens if we're wrong?** Some mistakes are a revert away. Others aren't.

Guardrails are just those questions written down in a form a machine can check.

## Measure the risk instead of arguing about it

The useful shift for me was treating auto-merge as something to *measure*. If you look at what would have happened had a guardrail been in place — which pull requests it would have let through, and how many of those later needed a fix — the discussion moves from "do we trust agents?" to "how strict does this rule need to be?".

## Strict, then loosen

It's much easier to start with a narrow boundary and widen it with evidence than to start wide and walk it back after an incident. A guardrail nobody qualifies for is a failed guardrail too, though — the goal is a lane that's genuinely useful, not a lane that exists on paper.

Related: [[cache-the-work-not-the-wait]] — the same instinct of making the safe path the fast path.
