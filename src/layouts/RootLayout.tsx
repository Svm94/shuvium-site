import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col h-full w-full">
      <a
        href="#main-content"
        className="absolute left-4 z-50 bg-shuvium-saffron text-white px-4 py-2 font-semibold shadow-md focus:translate-y-0 -translate-y-[200%] transition-transform duration-200"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="flex-1 focus-visible:outline-none h-full w-full">
        <Outlet />
      </main>
    </div>
  );
}
