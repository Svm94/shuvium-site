import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 rounded-md bg-shuvium-saffron px-4 py-2 text-shuvium-blue font-bold shadow-lg transition-transform -translate-y-[200%] focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold focus-visible:ring-inset"
      >
        Skip to content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex flex-col focus-visible:outline-none"
      >
        <Outlet />
      </main>
    </div>
  );
}
