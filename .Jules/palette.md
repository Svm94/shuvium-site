## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2026-06-10 - Bypass Blocks (Skip to Content)
**Learning:** Adding a "skip to content" link is a key accessibility requirement for keyboard navigation, allowing users to bypass repetitive content. Implementing this with CSS transforms (`-translate-y-[200%]` to `translate-y-0`) provides a smoother visual transition when receiving focus compared to toggling `top` positions.
**Action:** Always implement a visually hidden "Skip to content" link early in the DOM tree, ensuring the main content container has a matching ID, `tabIndex={-1}`, and `focus-visible:outline-none` so it reliably receives keyboard focus without adding an unsightly outline.
