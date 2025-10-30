import React from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import QuickOverview from './components/QuickOverview';
import About from './components/About';
import Divisions from './components/Divisions';
import VisionVideo from './components/VisionVideo';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const handleContactSubmit = () => {
    alert('Thanks for reaching out! We will get back to you soon.');
  };

  const handleNewsletterSubmit = () => {
    alert('Subscribed successfully!');
  };

  const heroVideoSrc = 'https://www.w3schools.com/howto/rain.mp4';
  const visionVideoSrc = 'https://www.w3schools.com/howto/rain.mp4';

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Navigation />
      <Hero videoSrc={heroVideoSrc} />
      <QuickOverview />
      <About />
      <Divisions />
      <VisionVideo videoSrc={visionVideoSrc} />
      <Contact onSubmit={handleContactSubmit} />
      <Footer onNewsletterSubmit={handleNewsletterSubmit} />
    </div>
  );
}

export default App;