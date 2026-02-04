
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ComingSoon from './components/ComingSoon';
import FlexiblePayments from './components/FlexiblePayments';
import ExploreServices from './components/ExploreServices';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatButton from './components/AIChatButton';
import ChatModal from './components/ChatModal';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0b0118] text-white selection:bg-purple-500/30">
      {/* Background Decorative Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full" />
      </div>

      <Navbar />
      
      <main className="relative z-10 space-y-24 pb-24">
        <Hero onCtaClick={() => setIsChatOpen(true)} />
        
        <section id="value">
          <Features />
        </section>

        <section id="countries">
          <ComingSoon />
        </section>

        <section id="services">
          <FlexiblePayments />
          <ExploreServices />
        </section>

        <section id="about">
          <AboutUs />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />

      {/* Floating AI Travel Assistant */}
      <AIChatButton onClick={() => setIsChatOpen(true)} />
      {isChatOpen && <ChatModal onClose={() => setIsChatOpen(false)} />}
    </div>
  );
};

export default App;
