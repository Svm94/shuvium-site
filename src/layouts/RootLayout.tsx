import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="h-full w-full flex flex-col relative">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 rounded-md bg-shuvium-saffron px-4 py-2 text-shuvium-blue font-bold shadow-lg transition-transform duration-300 -translate-y-[200%] focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold focus-visible:ring-offset-2 focus-visible:ring-offset-shuvium-blue"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="focus-visible:outline-none h-full w-full flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;