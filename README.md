# Auth Interface Design

**[English](README.md) · [简体中文](README.zh-CN.md)**

A reusable Agent Skill for designing modern, responsive authentication journeys while preserving each application's existing identity and security model. It provides design instructions, practical state maps, accessibility checks, and a working offline HTML/CSS/JavaScript interface preview. It does not authenticate anyone.

## Features

- Desktop split composition and mobile-first adaptation, consistent card geometry, accessible glass-like surfaces with solid fallback, responsive spacing and subtle transitions.
- Staged email/password login and registration, email verification, password recovery, authenticator codes, passkeys, approved external sign-in, consent, and sensitive-operation verification.
- Persistent labels, keyboard navigation, native dialogs, clear errors and loading states, paste/autofill-friendly codes, reduced motion, transparency fallback, zoom, and narrow-screen guidance.
- Integration boundaries for the host's existing identity SDK/API, rather than a second or replacement authentication system.

## Install and use

Clone https://github.com/auraliushale-rgb/auth-interface-design or download the ZIP from GitHub. Put the repository contents in a folder named `auth-interface-design` under your agent's supported skills directory, so the agent reads `auth-interface-design/SKILL.md`. Some platforms instead support importing that folder directly. Follow your own platform's installation guidance.

Ask your agent, for example:

> Use auth-interface-design to improve our sign-in, registration and verification screens. Inspect existing design tokens, identity-provider capabilities and session contract. Keep the brand and backend unchanged, add responsive layouts and accessible loading/error states, then verify the real supported flows.

Read `SKILL.md` for the workflow; the references are opened as needed.

## Preview

Open `assets/index.html` in a modern browser. No build step, server, dependencies or network access are needed. The fictional preview demonstrates a progressive form, provider/verification choices, a native dialog, password visibility and error feedback. Type fictional sample values only. It sends no requests, saves nothing and cannot produce an authenticated session. The visual "completion" is not actual login. Never publish this preview as a working authentication page.

The CSS is a light-theme example, not a mandate: replace tokens, labels, provider marks, policies and art with the host's own; support dark theme only when the host already does. Use the host's real SDK and security controls for every actual action.

## Files

- `SKILL.md` — instructions and resource map.
- `references/visual-system.md` — layout, surfaces, tokens, motion.
- `references/flow-patterns.md` — states, transitions, and example wording.
- `references/integration.md` — host adapter contracts and security boundaries.
- `references/review-checklist.md` — browser, interaction and integration verification.
- `assets/` — standalone offline example (HTML, CSS, JS).
- `README.zh-CN.md` — equivalent Simplified Chinese guide.

## Validation

Check the JavaScript syntax with `node --check assets/preview.js` if Node.js is installed. Open the preview at desktop and mobile widths, keyboard navigate, test password mismatch, dialog dismissal, alternate methods and reduced motion. Test server callbacks, authorization and MFA in the consuming application's own integration suite. This skill does not certify accessibility, security or legal compliance.

## License

MIT. Copyright © 2026 auraliushale-rgb. See [LICENSE](LICENSE).
