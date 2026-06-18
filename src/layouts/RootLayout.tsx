import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col h-screen w-screen">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-[200%] bg-shuvium-gold text-shuvium-blue px-4 py-2 font-bold transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="flex-1 focus-visible:outline-none flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
