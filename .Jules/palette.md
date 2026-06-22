## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2024-06-22 - Skip to Content Transition Styling
**Learning:** Using positional `top` properties to hide and show a skip-to-content link causes an abrupt, unpolished visual jump when it receives focus.
**Action:** Use CSS transforms like `-translate-y-[200%]` in the default state and `translate-y-0` on `focus-visible` with a `transition-transform` class. This creates a much smoother, more deliberate slide-in effect that improves perceived quality and accessibility experience.
