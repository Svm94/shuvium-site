import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="flex h-full w-full flex-col">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-[200%] bg-shuvium-saffron px-4 py-2 font-medium text-white transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
