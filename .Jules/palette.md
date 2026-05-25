## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2025-04-09 - Accessible Skip-to-Content Link Animations
**Learning:** For visually hidden "Skip to content" bypass links, using positional values (like `top: -999px` to `top: 0`) creates jarring transitions for keyboard users when receiving focus. CSS transforms (`-translate-y-[200%]` or `-translate-y-full` transitioning to `translate-y-0`) provide a smoother, less disruptive visual experience.
**Action:** When creating skip links, rely on CSS transforms (`translate`) and `transition-transform` instead of positional properties to achieve a smooth appearance when they receive `focus-visible`.
