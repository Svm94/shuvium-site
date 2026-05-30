import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-[200%] rounded-md bg-shuvium-gold px-4 py-2 text-shuvium-blue font-bold transition-transform duration-300 focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold focus-visible:ring-offset-2 focus-visible:ring-offset-shuvium-blue"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="focus-visible:outline-none h-full w-full">
        <Outlet />
      </main>
    </>
  );
}
