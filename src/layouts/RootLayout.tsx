import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="absolute left-4 top-4 -translate-y-[200%] bg-shuvium-gold text-shuvium-blue px-4 py-2 font-bold rounded shadow-lg transition-transform focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-saffron z-50"
      >
        Skip to main content
      </a>
      <div className="flex-1 flex flex-col">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
