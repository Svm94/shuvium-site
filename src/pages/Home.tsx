import React from 'react';

const Home: React.FC = () => {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 w-full items-center justify-center bg-shuvium-blue text-white focus-visible:outline-none"
    >
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-shuvium-gold">Shuvium Sanctum</h1>
        <p className="text-lg text-shuvium-saffron">Locked Viewport Initialized</p>
      </div>
    </main>
  );
};

export default Home;
