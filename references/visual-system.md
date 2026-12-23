# Visual system and motion

## Layout

Use the host's logo, color, icon set and type scale. A desktop shell can use a two-column grid: introductory brand statement and optional static artwork or a product preview on the left; a single form card on the right. Center the stage vertically when height permits, keep footer links reachable, and allow the document to scroll on short screens. The form can remain approximately 24–30rem wide. Use fluid spacing and a comfortable text measure rather than absolute placements.

On narrow widths, stack or hide the decorative region, preserve title and brand, show email and organization-approved providers directly. A mobile welcome screen followed by an email screen is optional; provide an unambiguous back action, retain entered non-secret identifier only as needed, support orientation changes and virtual keyboards, respect safe areas. No nested scroll traps or viewport-height clipping. Dialog max height must account for short viewports and scroll the body.

## Material and tokens

Map tokens locally rather than globally: background, surface-solid, surface-translucent, text, muted, line, accent, error, focus, radius, shadow, gap, control-height. Start with opaque readable surfaces. Enable bounded backdrop blur only where supported, with subtle rim and shadow; don't blur text or stack nested filters. Glass is an optional visual surface, not a design requirement. Maintain contrast under the worst background, including at fallbacks and reduced transparency; use a strong accent for focus, not opacity alone.

Align input and button heights (44px default), rounded shapes and borders across provider, main, resend and verification controls. Distinguish actions by hierarchy and explicit label, not only color. Password visibility is a genuine button with updated accessible state; do not suppress password managers. Use visible text for provider name and approved mark when licensed.

## Motion

Use short purposeful transitions (roughly 180–280ms) for a revealing form section, subtle fade, sheet entry or segmented control. Do not animate from a collapsed hidden region by height if it causes clipping; disable inactive controls with hidden/inert rather than opacity alone. Preserve layout and move focus only after meaningful state changes.

Product illustration may morph into a synthetic interface preview or crossfade between two decorative scenes. Reserve a stable bounding box. Render no identifiable records and no live user data; mark preview as decorative and hidden from assistive technology. Offer a pause control if it loops beyond five seconds. Stop timers and frame work on page hidden, unmount, and reduced motion; restore only on explicit permitted behavior. Prefer CSS crossfade or transforms over elaborate canvas; don't use motion as a status indicator on its own. If unsupported or slow, display the static first scene.

No mandatory theme is added: inherit the host's supported themes and test each. Use direction-aware logical properties and avoid embedding fixed text in art.
