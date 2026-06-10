import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 rounded-md bg-shuvium-saffron px-4 py-2 text-white font-medium shadow-md transition-transform duration-300 -translate-y-[200%] focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="flex-1 focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
