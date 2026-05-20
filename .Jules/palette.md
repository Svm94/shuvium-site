## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2025-05-20 - Skip-to-content Visibility Patterns
**Learning:** For bypass blocks like skip-to-content links, using CSS transforms (`-translate-y-full` or `-translate-y-[200%]`) on absolute positioned elements provides a much smoother transition upon receiving `focus-visible` compared to toggling positioning properties (e.g., `top: -999px` to `top: 1rem`).
**Action:** Always implement visually hidden but keyboard-accessible navigation elements using transform transitions. Ensure the target element has a matching ID, `tabIndex={-1}`, and explicit `focus-visible` styling (like `ring-inset`) so keyboard users immediately see where their focus landed.
