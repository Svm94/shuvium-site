import { Outlet } from 'react-router-dom';

export function RootLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed top-0 left-4 z-50 rounded-b-md bg-shuvium-saffron px-4 py-2 font-bold text-shuvium-blue transition-transform duration-300 -translate-y-full focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-shuvium-gold"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="h-full w-full focus-visible:outline-none">
        <Outlet />
      </main>
    </>
  );
}
