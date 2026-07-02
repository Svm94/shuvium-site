## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2026-07-02 - Bypass Blocks & Smooth Transitions
**Learning:** For skip-to-content links, using CSS transforms (`-translate-y-[200%]`, changing to `translate-y-0` on `focus-visible`) provides a much smoother visual transition compared to toggling `top` positional values. Additionally, the target main content container must have an explicit `tabIndex={-1}` and `focus-visible:outline-none` so it properly receives keyboard focus without adding an unsightly permanent ring.
**Action:** When implementing skip-to-content links, use CSS transforms for visibility toggling and ensure the target `<main>` element has `tabIndex={-1}` and `focus-visible:outline-none`.
