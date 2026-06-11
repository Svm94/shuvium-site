## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2025-06-11 - Skip-to-content Link Animations
**Learning:** Using position toggling (like changing `top` properties) to show skip-to-content links causes jarring visual jumps when they receive focus. Screen reader and keyboard users experience smoother transitions when CSS transforms (`-translate-y-[200%]` to `translate-y-0`) are used instead. The combination of `tabIndex={-1}` and `focus-visible:outline-none` on the target main element prevents an unsightly permanent focus ring on the entire layout.
**Action:** Always use CSS translate properties rather than absolute positioning for skip link reveal animations, and ensure the bypass target has appropriate focus management (tabIndex and outline handling).
