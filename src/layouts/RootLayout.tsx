import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 rounded bg-shuvium-gold px-4 py-2 font-bold text-shuvium-blue transition-transform -translate-y-[200%] focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-shuvium-blue"
      >
        Skip to main content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="h-full w-full outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-shuvium-saffron"
      >
        <Outlet />
      </main>
    </>
  );
}
