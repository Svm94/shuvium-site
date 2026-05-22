## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2024-05-22 - Skip to Content Transition Styling
**Learning:** Using `top` or `left` positional changes to visually reveal a skip-to-content link on `focus-visible` causes layout jumps and rough visual transitions, diminishing the perceived quality of keyboard navigation UX.
**Action:** Always use CSS transforms (e.g., `-translate-y-[200%]` switching to `translate-y-0`) coupled with CSS transitions for animating visually hidden, accessible elements into the viewport upon receiving focus.
