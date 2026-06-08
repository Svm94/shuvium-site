import { Outlet } from 'react-router-dom';

const RootLayout = () => {
  return (
    <div className="flex h-full w-full flex-col">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 rounded bg-shuvium-gold px-4 py-2 font-bold text-shuvium-blue shadow-lg transition-transform -translate-y-[200%] focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="h-full w-full flex-grow focus-visible:outline-none">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
