
import React from 'react';

const FlexiblePayments: React.FC = () => {
  return (
    <section className="px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center md:text-left">Flexible Payments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="glass-card p-10 rounded-3xl hover:border-violet-500/30 transition-all group">
            <div className="w-14 h-14 bg-violet-600/20 rounded-2xl flex items-center justify-center text-violet-400 mb-8">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Seamless Wallet Upload</h3>
            <p className="text-gray-400 leading-relaxed">
              Instantly top up your digital wallet using your European bank account. <br />
              Secure, fast, and always at the best rate.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-card p-10 rounded-3xl hover:border-violet-500/30 transition-all group">
            <div className="w-14 h-14 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400 mb-8">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Travel Now, Pay Later</h3>
            <p className="text-gray-400 leading-relaxed">
              Enjoy your dream vacation now and split your payments <br />
              over several months with our flexible financing options.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlexiblePayments;
