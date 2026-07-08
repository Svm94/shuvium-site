import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="absolute left-4 top-4 -translate-y-[200%] bg-shuvium-gold text-shuvium-blue px-4 py-2 font-bold rounded shadow-lg transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
}
