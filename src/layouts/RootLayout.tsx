import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="h-full w-full flex flex-col">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 rounded bg-shuvium-saffron px-4 py-2 font-semibold text-white transition-transform duration-200 -translate-y-[200%] focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="flex-1 w-full h-full focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
