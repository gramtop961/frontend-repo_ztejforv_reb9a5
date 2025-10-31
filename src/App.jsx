import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen font-['Inter','ui-sans-serif','system-ui'] text-gray-900 bg-white">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
      </main>
      <Footer />
    </div>
  );
};

export default App;
