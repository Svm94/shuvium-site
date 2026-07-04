## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2025-07-04 - Skip-to-content Layout Thrashing Prevention
**Learning:** Using positional values (like `top: -100px` to `top: 0`) for skip-to-content links can cause layout thrashing and jarring visual pop-ins upon receiving focus.
**Action:** Use CSS transforms (e.g. `translate-y-[-200%]` to `translate-y-0`) coupled with `transition-transform` to achieve smoother, more performant visual transitions without impacting layout calculations.
