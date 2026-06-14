import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="absolute left-4 top-0 z-50 -translate-y-[200%] rounded-b-md bg-shuvium-saffron px-4 py-2 text-white transition-transform duration-300 focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-shuvium-gold"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
