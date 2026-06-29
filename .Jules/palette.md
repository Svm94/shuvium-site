## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2025-04-09 - Bypass Block Accessibility Standard
**Learning:** To support keyboard users efficiently, complex single-page applications should implement a visually hidden "Skip to content" link early in the DOM that becomes visible upon `focus-visible`.
**Action:** The target main content container must have a matching ID, `tabIndex={-1}`, and `focus-visible:outline-none` to properly receive keyboard focus without displaying an unsightly permanent ring. Add this skip link at the top level of the layout.
