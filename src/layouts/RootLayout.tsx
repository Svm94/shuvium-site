import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="h-full w-full">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-[200%] rounded bg-shuvium-gold px-4 py-2 font-bold text-shuvium-blue transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-saffron focus-visible:ring-inset"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="h-full w-full focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
}
