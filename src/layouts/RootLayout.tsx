import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="absolute left-4 z-50 -translate-y-[200%] bg-shuvium-saffron text-shuvium-blue px-4 py-2 font-bold transition-transform focus-visible:translate-y-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold focus-visible:ring-offset-2 focus-visible:ring-offset-shuvium-blue"
      >
        Skip to content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 focus-visible:outline-none w-full h-full"
      >
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
