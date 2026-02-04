
import React from 'react';

const services = [
  {
    title: "Tourist Attractions",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Experiences",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Tours",
    image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80&w=800",
  }
];

const ExploreServices: React.FC = () => {
  return (
    <section className="px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center md:text-left">Explore Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="relative group aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-lg cursor-pointer">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-50 group-hover:brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-violet-900/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl font-bold">{service.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreServices;
