## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2025-04-10 - Skip-to-content links using CSS transforms
**Learning:** Skip-to-content links that are visually hidden until focus is received can be smoothly animated by manipulating CSS transforms rather than layout properties. Using `-translate-y-[200%]` (or `-translate-y-full`) and transitioning to `translate-y-0` on `focus-visible` creates a much smoother visual transition than toggling `top` positional values.
**Action:** Implement visually hidden elements (like skip-to-content links) using transform translations combined with `focus-visible` instead of absolute positioning property toggles when animation smoothness is desired.
