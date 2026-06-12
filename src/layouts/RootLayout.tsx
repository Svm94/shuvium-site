import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Skip to content link */}
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-[200%] bg-shuvium-gold text-shuvium-blue px-4 py-2 font-bold rounded-md transition-transform duration-300 focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-saffron"
      >
        Skip to content
      </a>

      {/* Main content wrapper */}
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
}
