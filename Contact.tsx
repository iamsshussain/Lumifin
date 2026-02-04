
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-10">Get in Touch</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-violet-500 transition-colors"
              />
              <input 
                type="email" 
                placeholder="E-mail" 
                className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-violet-500 transition-colors"
              />
            </div>
            <input 
              type="tel" 
              placeholder="Phone" 
              className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-violet-500 transition-colors"
            />
            <input 
              type="text" 
              placeholder="Company" 
              className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-violet-500 transition-colors"
            />
            <textarea 
              placeholder="Message" 
              rows={4}
              className="w-full bg-transparent border-b border-white/20 py-4 outline-none focus:border-violet-500 transition-colors resize-none"
            ></textarea>
            
            <button className="px-12 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full font-bold mt-8 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-105 transition-transform">
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
