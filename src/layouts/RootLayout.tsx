import React from 'react';
import { Outlet } from 'react-router-dom';

const RootLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="absolute top-0 left-0 z-50 p-3 bg-shuvium-saffron text-white font-bold transition-transform duration-200 -translate-y-[200%] focus-visible:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-shuvium-gold focus-visible:ring-offset-2 focus-visible:ring-offset-shuvium-blue"
      >
        Skip to content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex flex-col focus-visible:outline-none"
      >
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
