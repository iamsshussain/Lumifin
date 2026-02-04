
import React from 'react';

const Navbar: React.FC = () => {
  const navItems = ['Value', 'Countries', 'Services', 'Testimonies', 'About', 'Team'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
             <span className="font-bold text-lg">L</span>
          </div>
          <span className="text-2xl font-bold tracking-tight">Lumifin</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 p-1 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-4 py-1.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Empty placeholder for symmetry if needed or extra CTA */}
        <div className="w-24 md:block hidden"></div>
      </div>
    </nav>
  );
};

export default Navbar;
