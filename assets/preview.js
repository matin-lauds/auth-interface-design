"use strict";
// Offline UI prototype. This script intentionally has no authentication adapter.
const byId = (id) => document.getElementById(id);
const form = byId("form"), fields = byId("fields"), alternate = byId("alternate");
const title = byId("step-title"), help = byId("step-help"), primary = byId("primary"), status = byId("status"), error = byId("error");
const panel = byId("panel");
let route = "identify";
const controls = {
  email: { label: "Email address", type: "email", autocomplete: "username", placeholder: "name@example.com" },
  password: { label: "Password", type: "password", autocomplete: "current-password" },
  newPassword: { label: "New password", type: "password", autocomplete: "new-password" },
  confirm: { label: "Confirm new password", type: "password", autocomplete: "new-password" },
  code: { label: "Verification code", type: "text", autocomplete: "one-time-code", inputMode: "numeric", maxLength: 6, pattern: "[0-9]{6}" }
};
const states = {
  identify: { title: "Sign in", help: "Enter an example email to preview the next screen.", fields: ["email"], action: "Continue", next: "password", links: [["Create account", "register"], ["Other methods", "methods"], ["Continue with provider", "provider"]] },
  password: { title: "Enter password", help: "This screen is for visual testing only. Never enter a real password.", fields: ["password"], action: "Sign in", next: "factor", links: [["Forgot password?", "recover"], ["Other methods", "methods"], ["Back", "identify"]] },
  register: { title: "Create account", help: "Example registration. Production must use real policy and consent controls.", fields: ["email","newPassword","confirm"], action: "Preview verification", next: "verify", links: [["Terms and privacy (placeholder)", "policy"], ["Back to sign in", "identify"]] },
  recover: { title: "Recover account", help: "If this address is eligible, instructions can be sent by your identity provider.", fields: ["email"], action: "Preview code step", next: "recoveryCode", links: [["Back", "password"]] },
  recoveryCode: { title: "Verify recovery", help: "Enter a fictional six-digit value for the preview. No message was sent.", fields: ["code"], action: "Preview reset", next: "reset", links: [["Resend code (preview)", "resend"], ["Back", "recover"]] },
  reset: { title: "Choose a new password", help: "Use fictional text only. No password will change.", fields: ["newPassword","confirm"], action: "Preview completion", next: "complete", links: [["Cancel", "identify"]] },
  verify: { title: "Verify email", help: "Enter an example six-digit value. No email is sent from this demo.", fields: ["code"], action: "Preview completion", next: "complete", links: [["Resend code (preview)", "resend"], ["Back", "register"]] },
  factor: { title: "Additional verification", help: "A real identity provider determines which factors are required.", fields: ["code"], action: "Preview completion", next: "complete", links: [["Use passkey", "passkey"], ["Other methods", "methods"], ["Cancel", "identify"]] },
  methods: { title: "Other methods", help: "Only host-enabled methods should appear in production.", fields: [], action: "Preview authenticator", next: "factor", links: [["Preview passkey", "passkey"], ["Preview provider", "provider"], ["Back", "identify"]] },
  passkey: { title: "Use a passkey", help: "The real application invokes the native credential prompt. This demo does not.", fields: [], action: "Preview prompt", next: "passkeyPrompt", links: [["Try another method", "methods"], ["Cancel", "identify"]] },
  provider: { title: "External sign-in", help: "A real application redirects to its approved identity provider.", fields: [], action: "Preview callback", next: "complete", links: [["Cancel", "identify"]] },
  complete: { title: "Preview finished", help: "This is a visual state only. No verification, account creation or sign-in has occurred.", fields: [], action: "Start again", next: "identify", links: [] }
};
function makeButton(label, onClick, className) {
  const b = document.createElement("button"); b.type = "button"; b.textContent = label;
  if (className) b.className = className;
  b.addEventListener("click", onClick); return b;
}
function makeField(key) {
  const config = controls[key], wrap = document.createElement("div"); wrap.className = "field";
  const label = document.createElement("label"); label.htmlFor = "field-" + key; label.textContent = config.label;
  const input = document.createElement("input"); input.id = label.htmlFor; input.required = true;
  for (const prop of ["type","autocomplete","placeholder","inputMode","maxLength","pattern"]) if (config[prop] !== undefined) input[prop] = config[prop];
  input.setAttribute("aria-describedby","error");
  wrap.append(label);
  if (config.type === "password") {
    const row = document.createElement("div"); row.className = "password-wrap";
    const toggle = makeButton("Show", () => {
      const shown = input.type === "password"; input.type = shown ? "text" : "password";
      toggle.textContent = shown ? "Hide" : "Show"; toggle.setAttribute("aria-pressed", String(shown));
    });
    toggle.setAttribute("aria-controls", input.id); toggle.setAttribute("aria-pressed","false");
    row.append(input,toggle); wrap.append(row);
  } else wrap.append(input);
  return wrap;
}
function showDialog(heading, copy) {
  byId("panel-title").textContent = heading; byId("panel-copy").textContent = copy;
  if (typeof panel.showModal === "function") panel.showModal();
  else status.textContent = copy;
}
function action(target) {
  if (target === "policy") return showDialog("Policy example", "Insert your organization's actual policy links and consent requirement.");
  if (target === "passkeyPrompt") return showDialog("Passkey prompt preview", "No device credential was requested. Close the preview and try another method.");
  if (target === "resend") { status.textContent = "Preview only. No code was sent; the real host determines resend availability."; return; }
  render(target);
}
function render(target, moveFocus = true) {
  if (!Object.hasOwn(states,target)) return;
  form.reset();
  route = target; const state = states[target];
  fields.replaceChildren(); alternate.replaceChildren(); status.textContent = ""; error.hidden = true; error.textContent = "";
  title.textContent = state.title; help.textContent = state.help; primary.textContent = state.action;
  for (const key of state.fields) fields.append(makeField(key));
  for (const [label,destination] of state.links) alternate.append(makeButton(label,()=>action(destination),"link"));
  if (moveFocus) title.focus();
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const next = byId("field-newPassword"), confirm = byId("field-confirm");
  if (next && confirm && next.value !== confirm.value) {
    error.textContent = "The example passwords do not match."; error.hidden = false; confirm.focus(); return;
  }
  action(states[route].next);
});
render("identify",false);
