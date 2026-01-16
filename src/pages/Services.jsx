import React from 'react';
import { services, agents } from '../data/properties';

const Services = () => {
  return (
    <div className="bg-white text-slate-900 pt-36 pb-32">
      <div className="container-custom">

        {/* Editorial Header */}
        <header className="max-w-4xl mb-40">
          <h2 className="text-[11px] uppercase tracking-[0.45em] text-slate-400 mb-10 font-semibold">
            Specializations
          </h2>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[1.05]">
            Comprehensive <br />
            <span className="font-semibold italic">Industry Expertise</span>
          </h1>
          <p className="mt-12 text-lg text-slate-500 font-light leading-relaxed max-w-xl">
            Bespoke real estate advisory for discerning clients navigating Nigeria’s
            most valuable residential and commercial opportunities.
          </p>
        </header>

        {/* Services – Editorial Rows */}
        <section className="border-t border-slate-100">
          {services.map((service, index) => (
            <div
              key={index}
              className="group py-20 border-b border-slate-100 transition-colors duration-500 hover:bg-slate-50/40"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                <div>
                  <span className="text-xs font-mono text-slate-300 block mb-6">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl font-light uppercase tracking-widest">
                    {service.title}
                  </h3>
                </div>

                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-14">
                  <p className="text-slate-500 font-light leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-5">
                    {['Strategic Advisory', 'Asset Valuation', 'End-to-End Execution'].map(
                      (item, idx) => (
                        <li
                          key={idx}
                          className="text-[11px] uppercase tracking-[0.25em] font-semibold flex items-center gap-4"
                        >
                          <span className="w-1 h-1 bg-slate-900"></span>
                          {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Method – Horizontal Logic */}
        <section className="py-36">
          <h2 className="text-[11px] uppercase tracking-[0.45em] text-slate-400 mb-20 text-center font-semibold">
            The Method
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            {[
              { step: '01', title: 'Consultation', desc: 'Clarifying intent and objectives.' },
              { step: '02', title: 'Curation', desc: 'Market intelligence & sourcing.' },
              { step: '03', title: 'Evaluation', desc: 'Risk, value, and opportunity.' },
              { step: '04', title: 'Execution', desc: 'Discreet, seamless closure.' }
            ].map((item, i) => (
              <div key={i} className="relative pt-10 border-t border-slate-100">
                <span className="absolute -top-6 left-0 text-4xl font-semibold italic text-slate-100">
                  {item.step}
                </span>
                <h4 className="mt-6 text-sm font-bold uppercase tracking-widest mb-3">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 font-light leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Advisors */}
        <section className="pt-32 border-t border-slate-100">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <h2 className="text-4xl font-light tracking-tight">
              The Advisors
            </h2>
            <button className="text-xs font-bold uppercase tracking-[0.35em] border-b border-slate-900 pb-2 hover:text-slate-400 transition-colors">
              Join the Studio
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            {agents.map(agent => (
              <div key={agent.id} className="group">
                <div className="aspect-[3/4] overflow-hidden bg-slate-100 mb-10 grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                </div>

                <h3 className="text-lg font-medium tracking-tight mb-1">
                  {agent.name}
                </h3>
                <p className="text-xs uppercase tracking-widest text-slate-400 mb-8">
                  {agent.title}
                </p>

                <div className="flex gap-8 pt-6 border-t border-slate-50">
                  <a
                    href={`mailto:${agent.email}`}
                    className="text-[11px] font-bold uppercase tracking-widest hover:text-slate-400 transition-colors"
                  >
                    Email
                  </a>
                  <a
                    href={`tel:${agent.phone}`}
                    className="text-[11px] font-bold uppercase tracking-widest hover:text-slate-400 transition-colors"
                  >
                    Phone
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Services;
