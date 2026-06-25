import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="absolute left-0 top-0 z-50 -translate-y-[200%] bg-shuvium-saffron p-3 text-white transition-transform focus-visible:translate-y-0 focus-visible:outline-none"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
}
