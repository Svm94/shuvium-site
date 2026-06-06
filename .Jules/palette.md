## 2025-06-06 - Implement Skip to Content Link
**Learning:** For a fully accessible SPA, implementing a 'Skip to Content' link is crucial to bypass repetitive navigation elements. We must target a \`<main id="main-content" tabIndex={-1}>\` element to ensure focus management works correctly without breaking the layout.
**Action:** Adding a `RootLayout` that injects the skip link dynamically using react-router's `<Outlet/>`, preventing layout shifts and avoiding duplicated code in multiple pages.

## 2025-06-06 - Appending to Journal
**Learning:** We need to append to the journal instead of replacing it, so previous learnings are preserved.
**Action:** Use `cat << 'EOF' >>` to append in bash commands going forward.
