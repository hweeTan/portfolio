---
title: Visual tests are contracts
summary: A screenshot diff is the cheapest way to promise a component won't change by accident.
stage: shipped
planted: 2023-08-02
tended: 2026-06-30
tags: [testing, design-systems]
---

Unit tests tell you a component *behaves*. They're bad at telling you it still *looks* right — and for a shared component library, looking right is half the contract.

While contributing to [Picasso](https://github.com/toptal/picasso), every component came with Storybook stories, and Happo turned those stories into screenshots that were compared on each change. The effect was bigger than catching regressions.

## Stories become the spec

If a state isn't in a story, it isn't tested, and if it isn't tested, it isn't really supported. Writing stories for TimePicker or Autocomplete forced the uncomfortable states into the open: empty, loading, error, very long values, right-to-left text, keyboard focus.

## Diffs make changes intentional

A visual diff turns "did this change anything?" into a yes-or-no question with a picture attached. When a diff is expected, approving it is a deliberate act that a reviewer can see. When it isn't, you've found a bug before anyone else did.

## Keep them boring

Flaky visual tests are worse than none. Fixed fonts, disabled animations and stable data are what keep the diffs meaningful.

Related: [[component-libraries-are-products]]
