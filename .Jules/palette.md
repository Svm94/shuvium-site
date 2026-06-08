## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.
## 2026-06-08 - Accessibility Standard (Bypass Blocks)
**Learning:** Skip-to-content links should be implemented early in the DOM (e.g., in `RootLayout.tsx`) and use CSS transforms (`-translate-y-[200%]`, to `translate-y-0`) instead of toggling positional values. The target main container must have `tabIndex={-1}` and `focus-visible:outline-none` to receive keyboard focus without an unsightly permanent ring.
**Action:** Use a layout wrapper to implement this globally without disrupting individual page components.
