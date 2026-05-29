import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex h-full w-full flex-col">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 rounded-md bg-shuvium-saffron px-4 py-2 font-medium text-white transition-transform -translate-y-[200%] focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold focus-visible:ring-offset-2 focus-visible:ring-offset-shuvium-blue"
      >
        Skip to content
      </a>
      <Outlet />
    </div>
  );
}
