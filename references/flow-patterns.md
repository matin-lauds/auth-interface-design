# Flow patterns

Adapt to the provider's real capability and challenge sequence; do not advertise unavailable factors. The table describes a UI representation, not permission logic.

| State | Content and action | Alternate / recovery |
| --- | --- | --- |
| Checking session | Neutral, bounded loading status with retry on failure | No signed-in content until host confirms |
| Sign-in / identify | Heading, email label, continue button; show approved providers | Create account, help, other available methods |
| Password | Identify destination, password field and show/hide, sign in | Edit identifier, forgot password, other verified methods |
| Registration | Account details, new password requirements, explicit agreement if required | Back to sign-in; display policy links before consent |
| Email challenge | Masked destination provided by server, labeled code, verify, resend only when permitted | Change destination by restarting the challenge, cancel |
| Recovery | Neutral request message; verification or link through approved backend; new password/confirmation | Return to sign-in; no account-existence disclosure |
| Authenticator | Explain dynamic code from registered authenticator, one paste-friendly field | Approved recovery methods only; expired/invalid retry with guidance |
| Passkey | Explicit button opens native OS/browser prompt; waiting/canceled/unsupported states | Retry or enabled alternative; do not silently downgrade MFA |
| Sensitive operation | Name the operation and requested verification; confirm only after host authorization | Cancel and return without mutation |
| Provider redirect | Show pending state and safe return handling | Retry or choose available method; never fake success |
| Required agreement | Actual policy links, accessible dialog, explicit acknowledgement where required | Decline/cancel; no automatic consent |
| Expired / rate-limited | Calm reason, server-driven retry or restart | No endless spinner, avoid claiming a nonexistent resend |
| Completed | Success only after host confirms authenticated session or requested operation | Appropriate navigation |

Progressively disclose fields rather than stacking all possibilities. If changing step, focus its heading or first applicable field; preserve meaningful errors in a live region, not a toast alone. On dialog cancel return to the invoker. Visible label must describe the action, e.g. "Send code", "Verify code", "Create account", not a permanent generic "Continue".

Example text: "If this address is eligible, you'll receive instructions." "Enter the code from your authenticator app." "The passkey prompt was canceled. Try again or use another available method." Avoid disclosing existence, account state, secrets, provider internals, or unsupported recovery routes. The host's privacy language and actual destination are authoritative. 
