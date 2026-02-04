
import React from 'react';

const countries = [
  { name: 'Thailand', flag: '🇹🇭' },
  { name: 'Vietnam', flag: '🇻🇳' },
  { name: 'Malaysia', flag: '🇲🇾' },
  { name: 'Indonesia', flag: '🇮🇩' },
  { name: 'Philippines', flag: '🇵🇭' },
];

const ComingSoon: React.FC = () => {
  return (
    <section className="px-6 py-20 text-center">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-16">Coming Soon</h2>
        <div className="flex flex-wrap justify-center gap-12">
          {countries.map((country) => (
            <div key={country.name} className="flex flex-col items-center gap-4 group">
              <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center text-4xl shadow-xl group-hover:shadow-violet-500/20 group-hover:scale-110 transition-all cursor-default">
                {country.flag}
              </div>
              <span className="text-gray-400 font-medium group-hover:text-white transition-colors">
                {country.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComingSoon;
