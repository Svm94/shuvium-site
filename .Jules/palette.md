## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2024-10-24 - Add skip-to-content accessibility link
**Learning:** For bypass block accessibility implementations like skip-to-content links, using CSS transforms (`-translate-y-[200%]`) provides smoother visual transitions than toggling CSS top positioning. The target main container must have `focus-visible:outline-none` and `tabIndex={-1}` to intercept focus correctly without permanently showing an unsightly focus ring on the entire page content.
**Action:** When implementing skip links, apply `-translate-y-full` to hide and `translate-y-0` on `focus-visible`. Always add matching `id` to the target `<main>` wrapper and style it with `focus-visible:outline-none`.
