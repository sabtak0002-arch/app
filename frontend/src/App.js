import React, { useRef } from 'react';
import "./App.css";
import { Toaster } from './components/ui/sonner';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import ServicesSection from './components/sections/ServicesSection';
import GallerySection from './components/sections/GallerySection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import AppointmentSection from './components/sections/AppointmentSection';
import EmergencySection from './components/sections/EmergencySection';
import Footer from './components/layout/Footer';
import MobileStickyBar from './components/layout/MobileStickyBar';

function App() {
  const scrollToAppointment = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="App min-h-screen bg-white">
      <Toaster position="top-right" richColors />
      <Navbar onBookAppointment={scrollToAppointment} />
      <main>
        <HeroSection onBookAppointment={scrollToAppointment} />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSection />
        <EmergencySection />
        <AppointmentSection />
      </main>
      <Footer />
      <MobileStickyBar onBookAppointment={scrollToAppointment} />
    </div>
  );
}

export default App;
