## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2025-02-28 - Skip-to-content links and smooth transitions
**Learning:** For skip-to-content links, toggling `top` positional values can cause abrupt visual jumps when the link receives focus.
**Action:** Use CSS transforms (`-translate-y-full` or `-translate-y-[200%]`, transitioning to `translate-y-0`) for smoother visual transitions upon receiving focus.
