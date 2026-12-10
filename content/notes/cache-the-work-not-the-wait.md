---
title: Cache the work, not the wait
summary: Notes from making CI faster for many teams at once.
stage: shipped
planted: 2024-01-15
tended: 2026-04-08
tags: [ci, developer-experience]
---

On a developer-experience task force, most of the wins came from one idea: don't do work you've already done, and don't do work in a line when it could be done side by side.

## Cache results, not just dependencies

Caching `node_modules` is table stakes. The bigger win in GitHub Actions came from caching the *results* of workflow steps keyed on the inputs that actually affect them. If nothing a job depends on has changed, the job doesn't need to run again — its previous answer is still correct.

## Split, then parallelise

A single long test job is a queue. Splitting the suite into balanced shards and running them in parallel turns waiting time into machine time, which is much cheaper.

## Structure is a performance feature

Migrating a monolith to a monorepo wasn't only about tidiness. Clear package boundaries are what make "only test what changed" possible in the first place.

## Make the fast path the safe path

The best DX work doesn't ask engineers to change their habits. It makes the thing they already do faster, and keeps it correct.

Related: [[guardrails-before-auto-merge]]
