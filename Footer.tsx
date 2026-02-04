
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="px-6 py-12 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex gap-8 text-sm text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Contact</a>
          <a href="#" className="hover:text-white transition-colors">Legal</a>
          <a href="#" className="hover:text-white transition-colors">Social Media</a>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-violet-600 rounded flex items-center justify-center font-bold">L</div>
          <span className="text-gray-400">© 2024 Lumifin. All rights reserved.</span>
        </div>

        <div className="flex gap-6 text-gray-400 text-xl">
           <a href="#" className="hover:text-white">𝕏</a>
           <a href="#" className="hover:text-white">📸</a>
           <a href="#" className="hover:text-white">💼</a>
           <a href="#" className="hover:text-white">▶</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
