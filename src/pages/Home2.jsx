import React from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { properties, services } from '../data/properties';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const Home = () => {
  return (
    <div className="bg-white text-slate-900">
      
      {/* 1. REFINED HERO - Text on Solid, Image on Right */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content - Absolute Readability */}
          <div className="lg:col-span-6 z-10">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9] text-slate-900">
              Living <br />
              <span className="font-light italic text-slate-500">Redefined.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-md font-normal">
              A bespoke portfolio of Nigeria's most distinguished addresses, curated specifically for the discerning few.
            </p>
            <div className="flex items-center gap-8">
              <Link to="/properties" className="text-[11px] font-black tracking-[0.3em] uppercase bg-slate-900 text-white px-8 py-4 hover:bg-slate-800 transition-all">
                The Collection
              </Link>
              <Link to="/contact" className="text-[11px] font-bold tracking-[0.3em] uppercase text-slate-900 border-b-2 border-slate-900 pb-1">
                Consultation
              </Link>
            </div>
          </div>

          {/* Visual Content - No text overlaying here */}
          <div className="lg:col-span-6 h-[50vh] lg:h-[70vh]">
            <div className="w-full h-full relative">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
                alt="Luxury Estate" 
                className="w-full h-full object-cover rounded-sm grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-8 hidden md:block border border-slate-100">
                <p className="text-[10px] font-bold tracking-[0.5em] uppercase text-slate-400">Current Listing</p>
                <p className="text-sm font-medium mt-2">Ikoyi, Lagos State</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED WORKS - Increased Contrast */}
      <section className="py-32">
        <div className="container-custom">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-[11px] uppercase tracking-[0.4em] text-primary font-black mb-6">Selected Holdings</h2>
              <p className="text-4xl md:text-5xl font-medium tracking-tight text-slate-900">
                Architectural Excellence.
              </p>
            </div>
            <Link to="/properties" className="group flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-slate-900">
              Explore All <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
            {properties.slice(0, 3).map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXPERTISE - Bold Headings */}
      <section className="py-32 border-t border-slate-100 bg-slate-50/40">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-4">
              <h2 className="text-[11px] uppercase tracking-[0.4em] text-slate-400 mb-6 font-bold">Our Domain</h2>
              <p className="text-3xl font-medium leading-tight mb-6">Integrated Real Estate Concierge</p>
              <p className="text-slate-600 font-normal leading-relaxed">
                We transcend traditional brokerage, offering a holistic approach to asset management and acquisition.
              </p>
            </div>
            
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {services.map((service, index) => (
                <div key={index} className="border-l border-slate-900 pl-8">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-3 text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION - High Contrast */}
      <section className="py-32 bg-slate-900 text-white">
        <div className="container-custom text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-light italic mb-10">Ready to find your next address?</h2>
            <Link to="/contact" className="inline-block bg-white text-slate-900 text-[11px] font-bold uppercase tracking-[0.3em] px-12 py-5 hover:bg-slate-200 transition-all">
              Secure Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;