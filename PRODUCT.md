# Product


## Platform

web

## Stack

Plain static HTML/CSS with no build step, for the current prototype. The production stack is deferred by the user ("use stack later").

## Users

zoovasoup's personal portfolio. Audience priority is undecided; visitors are people evaluating the work, including recruiters, CTF peers, and potential collaborators.

## Product Purpose

Present zoovasoup's security work — CTF writeups and projects — as a personal portfolio. Success means a visitor can see the work and judge its credibility.

## Positioning

A security researcher's portfolio where CTF writeups and projects are the proof, not claims.

## Operating Context

Four static pages: Home, Writeups, Portfolio, Profile. Visitors browse writeups, which carry platform and difficulty filters, and project cards. Prototype copy is lorem ipsum, so the current site structure is ahead of the real content.

## Capabilities and Constraints

- Four pages: Home, Writeups, Portfolio, Profile.
- Writeups list includes platform (HTB, FlagYard) and difficulty filters.
- Home has a skills marquee and a live clock; Profile holds biography.
- Project cards and writeup entries exist as markup but not as real content.
- Writeup filters are not wired to any script yet.
- The prototype must stay plain static files until the stack decision is made.

## Brand Commitments

- Public handle: zoovasoup.
- Binding visual direction for the prototype: combine the style of https://tailwindcss.com/ and https://b0f.ru/. Not expanded here.

## Evidence on Hand

- Avatar: `src/hi.webp`.
- Links: https://github.com/zoovasoup and https://instagram.com/zoovasoup.
- The X/Twitter link is still `@placeholder`.
- No real writeup text, project screenshots, or project descriptions exist yet.
- Deployment target is not decided.

## Product Principles

- Let the work lead; writeups and projects carry the site.
- Show proof, not claims.
- Stay static and cheap to run until the stack choice is real.

## Accessibility & Inclusion

No product-specific requirement confirmed.

## Open Decisions

- Audience priority: recruiters, peers, collaborators, or several.
- Whether the writeups and projects are real or still to come.
- Deploy target.
- Whether the location/clock element stays.
