# Copilot Instructions

## Project overview

This repository contains a dependency-free static website. Runtime files are [index.html](../index.html), [styles.css](../styles.css), and [app.js](../app.js). Use a static server for local testing; do not add a framework or build system without a request to replace the simple architecture.

## Coding conventions

- Use semantic HTML and accessible labels.
- Keep JavaScript framework-free and use existing DOM helpers when possible.
- Preserve the dark Playbox visual system and responsive behavior.
- Use `escapeHtml()` for dynamic text inserted into HTML.
- Open external destinations with `target="_blank"` and `rel="noopener noreferrer"`.
- Keep mobile behavior working in the bottom navigation breakpoint.

## Game catalog

- The catalog must contain exactly 501 entries in `app.js`.
- Featured real games should use verified official or publisher URLs.
- Generated entries must remain discoverable through search and category filters.
- Search and filtering must update the visible count and load-more behavior.
- Do not imply that generated placeholder entries are official games.

## Media

- Use official Apple Music destination URLs and YouTube embed URLs.
- Preserve privacy and accessibility attributes on embedded video.
- If replacing an embed, verify that it can be embedded and still load in a third-party browser.

## Validation

- Run `python3 -m http.server 4173` and load `http://localhost:4173`.
- Verify game count, search, category filters, shuffle, load-more, navigation, Apple Music links, and YouTube embeds.
- Check desktop and mobile layouts.
- Keep external assets minimal; the current site does not require package installation.
