import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col h-full w-full">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-[200%] bg-shuvium-saffron px-4 py-2 text-shuvium-blue font-bold transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold focus-visible:ring-offset-2 focus-visible:ring-offset-shuvium-blue rounded"
      >
        Skip to content
      </a>
      <main
        id="main-content"
        className="flex-1 flex flex-col focus-visible:outline-none"
        tabIndex={-1}
      >
        <Outlet />
      </main>
    </div>
  );
}
