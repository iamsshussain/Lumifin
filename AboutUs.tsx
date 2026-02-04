
import React from 'react';

const team = [
  {
    name: "Pierre Lahbabi",
    role: "CEO & Co-Founder",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    social: { twitter: '#', instagram: '#', telegram: '#' }
  },
  {
    name: "Gaurav Bansal",
    role: "CTO & Co-Founder",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300",
    social: { twitter: '#', instagram: '#', telegram: '#' }
  }
];

const AboutUs: React.FC = () => {
  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-20 text-center">About Us</h2>
        <div className="flex flex-wrap justify-center gap-24">
          {team.map((member, idx) => (
            <div key={idx} className="text-center group">
              <div className="relative mb-8">
                <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-violet-500/20 group-hover:border-violet-500 transition-colors mx-auto p-1">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
              <p className="text-violet-400 mb-6 font-medium">{member.role}</p>
              <div className="flex justify-center gap-6">
                {Object.keys(member.social).map((platform) => (
                   <a key={platform} href="#" className="text-gray-400 hover:text-white transition-colors">
                      <span className="capitalize text-sm">{platform}</span>
                   </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
