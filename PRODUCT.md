# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The main visitors are recruiters and hiring managers in Belgium. They want to know quickly whether to contact Duncan De Vlaminck. Fellow developers come second.

## Product Purpose

The site presents Duncan's work as a software engineer. It succeeds when a visitor understands what Duncan builds, can check it in the project pages and demos, and sends an email or a LinkedIn message.

## Positioning

Duncan is a software engineer who ships with AI and has built real ERP, web and mobile software. Visitors can try two planning demos that follow the rules of tools Duncan built for Optimus.

## Operating Context

Visitors read the site on a phone or a computer and can download a CV in the language of the page. The site has Home, Work, project, About and Contact pages.

## Capabilities and Constraints

- The site is static and has no backend. Contact happens through email and LinkedIn links only.
- Every page exists in English, Belgian Dutch and Belgian French.
- The demos use invented projects, people and hours.
- The repository is public. Client and employer details must already be public.
- Each route has a script budget of a few kilobytes, set in `scripts/performance-audit.mjs`.

## Brand Commitments

- Keep the current look, described in `docs/design-system.md`.
- Keep the black and white portrait of Duncan.
- Company colours appear only where `docs/design-system.md` allows them.

## Evidence on Hand

- Project pages for Optimus ERP, the M&V Events app and Codifly, with copy in `src/i18n/`.
- Screenshots of Optimus, Optimus Go and the M&V Events app.
- Two planning demos in `src/demos/planning/`.
- One change to this site on the About page, from issue to merge, with links to the public record on GitHub.
- CVs in three languages in `public/cv/`.
- The site has no testimonials. Don't invent any, and don't invent numbers.

## Product Principles

- A recruiter should find what Duncan does and how to make contact without searching.
- Show working software and real screenshots before describing them.
- Claim only what the CV, the project pages or public sources support.
- Keep the three languages equal in content.

## Accessibility & Inclusion

Every route must score 100 in the Lighthouse accessibility audit. `docs/accessibility.md` lists the contrast values and the manual checks, including using the demos without dragging.
