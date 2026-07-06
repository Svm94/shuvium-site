## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2024-03-01 - [Skip to Content Link Implementation]
**Learning:** Adding a skip-to-content link required explicit layout hierarchy mapping to maintain Vite's `#root` lock height.
**Action:** Implemented visually hidden skip link inside `RootLayout` via `react-router-dom` using `transform: -translate-y-[200%]` to avoid layout shifts.
