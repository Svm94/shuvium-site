## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2024-05-24 - Accessible Skip-to-Content Link
**Learning:** Adding a global "Skip to content" link in a SPA without breaking layout requires carefully configuring an `<Outlet/>` wrapper (`RootLayout.tsx`) instead of modifying existing pages. For focus handling, applying `translate-y` transforms instead of modifying `top`/`left` positions creates a smooth visual transition.
**Action:** Use `src/layouts/RootLayout.tsx` for global accessibility elements like skip links and ensure the main content target uses `tabIndex={-1}` and `focus-visible:outline-none` so it successfully receives focus without a permanent unsightly ring.
