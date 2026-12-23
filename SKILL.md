---
name: auth-interface-design
description: "Design, implement, and review polished responsive authentication interfaces: sign-in, registration, password recovery, email verification, authenticator codes, passkeys, security step-up, and provider sign-in. Use when adding a branded auth screen, improving glass-like surfaces, progressive disclosure, accessible dialogs, loading and error states, or mobile authentication without replacing an existing identity backend."
license: MIT
---

# Authentication interface design

Create a calm, intentional authentication experience that preserves the host application's identity and authentication contracts. This skill is presentation and interaction guidance, not an identity provider or cryptographic library.

## Workflow

1. Inspect the target application's existing routes, identity-provider capabilities, forms, design tokens, typography, buttons, dialogs, motion, localization, and accessibility conventions. Record what already exists; do not redesign unrelated screens.
2. Map the actual server-supported transitions before changing layout. Read [flow patterns](references/flow-patterns.md). Never infer account existence, verification, or successful login from a visual state.
3. Build a consistent visual vocabulary using [surface and motion](references/visual-system.md). On roomy desktop screens, balance an editorial/product preview with a vertically centered auth card. On small screens, prioritize action and legibility; retain a direct route to email and enabled providers. Decorative motion or preview is optional.
4. Implement states using native forms, persistent labels, appropriate autocomplete, focus management, and clear primary/secondary actions. Use the target's own components or adapt the [example](assets/index.html). The example is deliberately offline and cannot sign in anyone.
5. Connect submit, cancel, resend, code verification, passkey and provider actions to documented host callbacks. Read [integration contract](references/integration.md). Preserve rate limits, existing challenges, factor policy, verified consent and session authorization.
6. Verify using [review checklist](references/review-checklist.md), including keyboard, zoom, narrow viewports, slow requests, reduced motion, transparency fallback, server errors, expiration and cancellation. Run relevant application tests. Report anything not tested.

## Design defaults

- One visible main action per step; clear alternate methods, back, recovery and cancel paths.
- One coherent input geometry and accessible focus treatment across all stages.
- Stable shell, short transitions, optional illustration-to-preview crossfade. Pause decorative work in background tabs and on reduced motion; never gate sign-in on animation.
- The verification field is one ordinary text input supporting paste, numeric keyboard and one-time-code autofill; do not split into six inaccessible focus traps.
- Show server-confirmed outcomes only. Errors should be concise, useful, non-enumerating and free of internal diagnostics.
- Don't store or expose typed credentials, one-time codes, recovery links, factor secrets or assertions; delegate credential handling to the host's vetted code.
- Reuse existing tokens and text; never copy another application's identity, data, branded assets or policy language.

## Resources

- [Visual system and motion](references/visual-system.md)
- [Flow patterns and microcopy](references/flow-patterns.md)
- [Host integration contract](references/integration.md)
- [Accessibility and review checklist](references/review-checklist.md)
- Offline design sample: [HTML](assets/index.html), [CSS](assets/auth.css), [JS](assets/preview.js).
