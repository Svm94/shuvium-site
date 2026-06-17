import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col h-full w-full">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-[200%] bg-shuvium-blue px-4 py-2 text-shuvium-gold shadow-lg transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-saffron focus-visible:ring-inset font-bold rounded-md"
      >
        Skip to content
      </a>
      <Outlet />
    </div>
  );
}
