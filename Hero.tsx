
import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative pt-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Main Content */}
        <div className="relative z-10 space-y-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="text-violet-400">Lumifin:</span> <span className="text-white">Pay Like a Local</span><br />
            Across Southeast Asia.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Effortless travel payments for Europeans. <br />
            Instant, secure, no hidden fees.
          </p>
          
          <button 
            onClick={onCtaClick}
            className="group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(139,92,246,0.5)]"
          >
            Get Early Access
            <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Background Image Container */}
        <div className="mt-16 relative w-full aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&q=80&w=2000" 
            alt="Southeast Asia Rice Terraces" 
            className="w-full h-full object-cover brightness-75 scale-105 transition-transform duration-[10s] hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0118] via-transparent to-transparent opacity-60" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
