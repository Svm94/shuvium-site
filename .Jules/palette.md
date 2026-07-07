## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2025-07-07 - Accessible Skip-to-Content Link
**Learning:** Adding a visually hidden "Skip to content" link that becomes visible on `focus-visible` using CSS transforms (`-translate-y-[200%]`) significantly improves keyboard accessibility without disrupting the initial visual design.
**Action:** Always include a skip-to-content link targeted to the main content container (`id="main-content"` with `tabIndex={-1}` and `focus-visible:outline-none`) early in the layout structure (e.g., `RootLayout.tsx`) for SPAs to allow screen reader and keyboard users to bypass navigation.
