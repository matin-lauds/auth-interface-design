# Host integration contract

This is framework-neutral design guidance. Use the existing application authentication adapter. The supplied preview has no adapter, backend, network requests, persistence, cryptography or identity verification. Never deploy the preview as a sign-in page.

Map visual states to real callbacks (names illustrative):

- beginSignIn(identifier), submitPassword(challenge, password)
- beginRegistration(input, acceptedPolicyVersion), sendEmailCode(challenge), verifyEmailCode(challenge, code), resendEmailCode(challenge)
- beginRecovery(identifier), completeRecovery(challenge, newPassword)
- verifyAuthenticator(challenge, code), beginPasskey(challenge), finishPasskey(challenge, assertion)
- startProvider(provider), handleProviderReturn(), verifySensitiveOperation(challenge)
- cancel(challenge), refreshSession(), logout()

All authorization, challenge creation/expiry/consumption, provider redirect validation, account discovery defenses, CSRF protection, credential storage, factor policy, rate limits, session binding and audit belong to the host's trusted backend or vetted identity SDK. No client-side role flag, local boolean, timer, success animation or route is a substitute. Treat every callback as untrusted input. Browser-native credential prompts require the proper secure context and real user gesture; use approved WebAuthn libraries and supported settings rather than reconstructing cryptography.

Use an explicit request state (idle, pending, retryable_error, terminal_error, confirmed), prevent duplicate actions, and ignore stale responses after navigation or cancellation. Keep security errors generic for unauthenticated visitors. Map safe response categories to actionable copy. In-flight cancellation is not proof backend mutation was canceled; reconcile state from the server when necessary.

Keep credential fields transient, never log them, store them in analytics, append them to URLs, or send them to unrelated endpoints. Avoid blocking password managers. Use username/email, current-password, new-password and one-time-code autocomplete as appropriate. Disable hidden fields or keep them out of the form; clear secrets when changing flow. The backend dictates retry deadlines, never just the countdown displayed by the browser. Availability of alternatives is server-controlled.

Policies, consent version and time, accessibility/localization and session checks should be integrated, not merely illustrated. Deployment and authentication certification are outside the skill.
