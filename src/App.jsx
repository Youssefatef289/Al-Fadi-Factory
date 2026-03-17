import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WoodTypes from './components/WoodTypes';
import Gallery from './components/Gallery';
import WhyUs from './components/WhyUs';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="font-sans antialiased text-dark selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WoodTypes />
        <Gallery />
        <WhyUs />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
