import React from 'react';

const About = () => {
  const stats = [
    { number: '500+', label: 'Properties Sold' },
    { number: '₦150B+', label: 'Value Transacted' },
    { number: '12+', label: 'Years Experience' },
    { number: '98%', label: 'Satisfaction' }
  ];

  const team = [
    { name: 'Chinwe Okoro', role: 'Founder & CEO', bio: 'Former investment banker with 15+ years in portfolio management.' },
    { name: 'Adebayo Adekunle', role: 'Managing Director', bio: 'Expert in large-scale commercial development projects.' },
    { name: 'Ngozi Eze', role: 'Head of Residential', bio: 'Curator of luxury residential properties across major cities.' }
  ];

  return (
    <div className="bg-white text-slate-900 pt-32 pb-24">
      <div className="container-custom">
        
        {/* Editorial Hero */}
        <header className="max-w-4xl mb-32">
          <h2 className="text-xs uppercase tracking-[0.4em] text-slate-400 mb-8 font-semibold">Our Identity</h2>
          <h1 className="text-5xl md:text-8xl font-light tracking-tight leading-[0.9] mb-12">
            Redefining the <br />
            <span className="font-semibold italic text-slate-800">Standard of Luxury</span>
          </h1>
          <p className="text-xl text-slate-500 font-light leading-relaxed max-w-2xl">
            Since 2012, we have served as a bridge between high-net-worth investors and Nigeria’s most prestigious architectural achievements.
          </p>
        </header>

        {/* Minimalist Stats - No Boxes, just typography */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-16 border-y border-slate-100 mb-32">
          {stats.map((stat, index) => (
            <div key={index} className="text-center md:text-left">
              <div className="text-3xl font-semibold tracking-tighter mb-1">{stat.number}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Dual Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-40">
          <div className="space-y-8">
            <h2 className="text-xs uppercase tracking-[0.4em] text-slate-400 font-semibold">The Narrative</h2>
            <div className="text-lg font-light leading-relaxed text-slate-600 space-y-6">
              <p>Elite Reality was founded on a singular premise: that luxury real estate in Nigeria deserved a level of transparency and sophistication equivalent to London or New York.</p>
              <p>What began as a boutique agency in Lagos has evolved into a full-service consultancy, managing a multi-billion naira portfolio for a global clientele.</p>
            </div>
          </div>
          <div className="bg-slate-50 p-12 md:p-16 flex flex-col justify-center">
            <h3 className="text-xs uppercase tracking-[0.4em] text-slate-400 mb-8 font-semibold">The Mandate</h3>
            <p className="text-2xl font-light italic leading-snug text-slate-800">
              "Our mission is not merely to facilitate transactions, but to curate environments where heritage and modern luxury intersect."
            </p>
          </div>
        </div>

        {/* Leadership - Grayscale Editorial Style */}
        <section className="mb-40">
          <h2 className="text-xs uppercase tracking-[0.4em] text-slate-400 mb-16 font-semibold">Leadership Studio</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className="aspect-[4/5] bg-slate-100 mb-8 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                   {/* Placeholder for professional portrait */}
                   <div className="w-full h-full flex items-center justify-center text-slate-300 text-6xl font-light">
                     {member.name.charAt(0)}
                   </div>
                </div>
                <h3 className="text-xl font-medium tracking-tight mb-1">{member.name}</h3>
                <p className="text-xs uppercase tracking-widest text-slate-400 mb-6">{member.role}</p>
                <p className="text-sm font-light leading-relaxed text-slate-500">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recognition - Minimalist Grid */}
        <section className="pt-24 border-t border-slate-100 text-center">
          <h2 className="text-xs uppercase tracking-[0.4em] text-slate-400 mb-16 font-semibold">Distinctions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              'Best Luxury Real Estate Firm 2023',
              'Excellence in Client Service 2022',
              'Top Lagos Agency 2021',
              'Innovation in Real Estate 2020'
            ].map((award, index) => (
              <div key={index} className="py-8 px-4 border border-slate-50 hover:border-slate-200 transition-colors">
                <p className="text-[10px] uppercase tracking-widest leading-loose font-bold">{award}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;