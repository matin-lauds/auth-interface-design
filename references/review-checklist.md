# Review checklist

## Visual / responsive
- [ ] Existing identity and component conventions preserved; no source-app names, artwork or real data.
- [ ] Form/card alignment at 320, 375, 768, 1024 and 1440px widths; short viewport, landscape, zoom 200%, large text and virtual keyboard.
- [ ] No clipped fields, fixed-height trapping, horizontal overflow, obscured footer or modal actions.
- [ ] Primary/alternate actions and provider buttons have consistent alignment and visible labels.
- [ ] Solid surface fallback, contrast and active/error/focus states work without blur; no reliance on color alone.
- [ ] Reduced motion, supported themes, RTL and long translations; decorative animation pauses when hidden or reduced motion.

## Interaction / accessibility
- [ ] Visible labels, appropriate type/autocomplete and password manager compatibility.
- [ ] Native keyboard submission; clear logical tab order and focus outlines; hidden controls not focusable.
- [ ] Accessible dialog name, focus entry and restoration, Escape/cancel; no trapped background controls.
- [ ] Verification accepts paste and autofill, leading zeros not lost, no forced auto-submission.
- [ ] Status and error announcements intelligible with screen reader; field error connected with aria-describedby.
- [ ] Targets spacious (44px default) and text/link contrast checked against actual rendered background.

## Host
- [ ] Every enabled method corresponds to actual server capabilities; no simulated sign-in shipped.
- [ ] Network slow/offline, rejection, expiry, resend cooldown, rate limit, browser passkey cancel/unavailable and provider callback error tested.
- [ ] Challenge or session state never derived from the screen; no MFA bypass if switching methods or dismissing dialog.
- [ ] Secrets not logged or persisted in UI; recovery and anonymous errors don't disclose existence.
- [ ] Verified consent uses actual host terms; agreements readable and operable.
- [ ] Existing auth integration tests, accessibility scans and cross-browser manual tests run; document any limitations.
