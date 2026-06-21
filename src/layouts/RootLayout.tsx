import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-[200%] bg-shuvium-blue text-white px-4 py-2 font-medium transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-saffron rounded-md shadow-lg"
      >
        Skip to content
      </a>
      <div className="flex-1 flex flex-col w-full h-full">
        <Outlet />
      </div>
    </div>
  );
}
