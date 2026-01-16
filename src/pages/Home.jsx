import React from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { properties, services } from '../data/properties';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const Home = () => {
  return (
    <div className="bg-white text-slate-900">

      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-[85vh] sm:h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury Estate"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 sm:bg-black/50 backdrop-blur-[2px]" />
        </div>

        <div className="container-custom relative z-10 px-6 sm:px-0">
          <div className="max-w-3xl">
            <h1 className="text-[44px] sm:text-6xl lg:text-[120px] font-light tracking-tight sm:tracking-tighter mb-8 sm:mb-12 leading-[0.9] text-white/80">
              Living <br />
              <span className="font-semibold italic">Redefined.</span>
            </h1>

            <p className="text-white/80 sm:text-xl text-grey-200 mb-8 sm:mb-12 leading-relaxed max-w-lg font-light italic">
              A bespoke portfolio of Nigeria's most distinguished addresses,
              curated for the discerning few.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">
              <Link
                to="/properties"
                className="text-[10px] font-bold tracking-[0.35em] text-white/80 uppercase border-b-2 border-white/80 pb-2 hover:opacity-50 transition-all"
              >
                The Collection
              </Link>
              <Link
                to="/contact"
                className="text-[10px] font-bold tracking-[0.35em] uppercase text-white/80 hover:text-white transition-all"
              >
                Private Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROPERTIES */}
      <section className="py-24 sm:py-32 lg:py-40">
        <div className="container-custom px-6 sm:px-0">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 sm:mb-24 gap-8">
            <div className="max-w-xl">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-slate-400 mb-6 sm:mb-8 font-bold">
                Selected Holdings
              </h2>
              <p className="text-3xl sm:text-5xl font-light tracking-tight leading-tight">
                Architectural <span className="font-semibold italic">Excellence</span> across the Federation.
              </p>
            </div>

            <Link
              to="/properties"
              className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
            >
              Explore All
              <ArrowRightIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 sm:gap-y-24">
            {properties.slice(0, 3).map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXPERTISE */}
      <section className="py-24 sm:py-32 lg:py-40 border-t border-slate-100 bg-slate-50/20">
        <div className="container-custom px-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-slate-400 mb-6 sm:mb-8 font-bold">
                Our Domain
              </h2>
              <p className="text-3xl sm:text-4xl font-light leading-[1.1] mb-6 sm:mb-8">
                Integrated Real Estate Concierge
              </p>
              <p className="text-slate-500 font-light leading-relaxed">
                We transcend traditional brokerage, offering a holistic approach
                to asset management, acquisition, and strategic development.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-16 sm:gap-y-20">
              {services.map((service, index) => (
                <div key={index} className="relative pl-10">
                  <span className="absolute left-0 top-0 text-xs font-bold text-slate-200 tracking-tighter">
                    0{index + 1}
                  </span>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="py-24 sm:py-32 lg:py-40 text-center">
        <div className="container-custom px-6 sm:px-0">
          <div className="max-w-2xl mx-auto space-y-8 sm:space-y-12">
            <h2 className="text-3xl sm:text-4xl font-light italic tracking-tight text-slate-900">
              Ready to begin your journey?
            </h2>

            <p className="text-slate-400 font-light uppercase text-[10px] tracking-[0.35em]">
              Lagos • Abuja • Port Harcourt • London
            </p>

            <div className="pt-6 sm:pt-8">
              <Link
                to="/contact"
                className="inline-block w-full sm:w-auto bg-slate-900 text-white text-[10px] font-bold uppercase tracking-[0.3em] px-12 sm:px-16 py-5 sm:py-6 hover:bg-slate-800 transition-all"
              >
                Secure a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
