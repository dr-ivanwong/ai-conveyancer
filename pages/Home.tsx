import React from 'react';
import Hero from '../components/Hero';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      <Hero />
      {/* Feature Section can go here */}
    </div>
  );
};

export default Home;