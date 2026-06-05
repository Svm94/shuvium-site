## 2025-04-08 - Custom UI Toggle Group Accessibility
**Learning:** Custom UI toggle groups lacking native radio semantics require explicit structural and state annotations to be accessible. Specifically, they must be wrapped in a container with `role="group"` and an `aria-label`, interactive elements must use `aria-pressed` to indicate their current state, and `focus-visible` utility classes should be included to support keyboard navigation explicitly.
**Action:** When creating custom toggle groups or segmented controls, always apply `role="group"`, an appropriate `aria-label`, `aria-pressed` for active states, and `focus-visible` classes for keyboard users.

## 2024-06-05 - [Bypass Blocks with Skip to Content]
**Learning:** Skip to content links implemented by altering visual positional bounds like `top` values or visibility/opacity properties might result in janky UI transitions or screen-reader bugs, whereas applying CSS transforms to visibly hidden items transitions significantly better.
**Action:** Implemented a bypass block logic leveraging `transition-transform -translate-y-[200%] focus-visible:translate-y-0` with focus management handling on the `id="main-content"` container (using `tabIndex={-1}` and `focus-visible:outline-none`) to safely transfer keyboard focus without unnecessary rings.
