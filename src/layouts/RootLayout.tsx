import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="absolute left-4 z-50 rounded-md bg-shuvium-saffron px-4 py-2 font-bold text-shuvium-blue transition-transform duration-300 -translate-y-[200%] focus-visible:translate-y-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold focus-visible:ring-offset-2 focus-visible:ring-offset-shuvium-blue"
      >
        Skip to content
      </a>
      <main id="main-content" className="flex-1 flex flex-col focus-visible:outline-none" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
