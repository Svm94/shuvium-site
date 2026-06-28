import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="absolute left-4 top-4 -translate-y-[200%] bg-shuvium-saffron text-white px-4 py-2 font-bold rounded shadow-lg focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold z-50 transition-transform duration-300"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
