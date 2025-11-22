
import React from 'react';
import Navbar from './components/ui/Navbar';
import Hero from './components/sections/Hero';
import Process from './components/sections/Process';
import Services from './components/sections/Services';
import Benefits from './components/sections/Benefits';
import Pricing from './components/sections/Pricing';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import FAQ from './components/sections/FAQ';
import Footer from './components/sections/Footer';

const App = () => {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <main className="relative">
        <Navbar />
        <Hero />
        <Process />
        <Services />
        <Benefits />
        <Pricing />
        <Testimonials />
        <Contact />
        <FAQ />
        <Footer />
      </main>
    </div>
  );
};

export default App;
