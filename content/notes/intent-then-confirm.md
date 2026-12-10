---
title: Intent, then confirm
summary: A pattern for agentic UI — say what you want in words, check it on a structured screen.
stage: prototype
planted: 2026-02-11
tended: 2026-12-02
tags: [agents, interaction, ui]
---

Most interfaces ask people to translate what they want into the shape of the app: find the right menu, open the right form, fill the fields in the right order. Chat removes that translation, but it introduces a new problem — free text is hard to trust when the result matters.

The pattern I keep coming back to has two halves.

## 1. Intent in

The user says what they want, in their own words, by typing or by voice. *"Book a 30 minute call with Anna next Tuesday afternoon."* No menus.

## 2. Structure out

The app doesn't just do it. It answers with a **structured UI**: a small form with the action, the person, the date, the time and the duration already filled in. Every value is visible, every value is editable, and nothing happens until the user confirms.

That second half is where trust comes from. The model can be wrong; the confirmation step makes it cheap to notice and cheap to fix.

## Things that matter in the details

- **Show your sources.** Highlight which words produced which field, so people can see *why* the app thinks it's Tuesday.
- **Ask about gaps, don't guess.** A missing time should be an empty field, not an invented one.
- **Keep the conversation going.** Editing the form and saying "actually, make it Wednesday" should both work.

There's a toy version of this on the lab bench: [Intent → UI](/lab/intent-to-ui). Work like [hashbrown.dev](https://hashbrown.dev) pushes the idea much further, with models choosing which components to render.

Related: [[guardrails-before-auto-merge]] — the same "humans confirm, machines propose" split, applied to code.
