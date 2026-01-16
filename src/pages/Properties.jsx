import React, { useState } from 'react';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';

const Properties = () => {
  const [filter, setFilter] = useState({
    type: 'all',
    location: 'all',
    minPrice: '',
    maxPrice: '',
    bedrooms: 'all',
  });

  const locations = ['All', 'Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano'];
  const propertyTypes = ['All', 'Villa', 'Penthouse', 'Estate', 'Apartment', 'Commercial'];

  const filteredProperties = properties.filter(property => {
    if (filter.type !== 'all' && property.type.toLowerCase() !== filter.type.toLowerCase()) return false;
    if (filter.location !== 'all' && !property.location.toLowerCase().includes(filter.location.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="bg-white text-slate-900 pt-24 sm:pt-32 pb-16 sm:pb-24 min-h-screen">
      <div className="container-custom px-6 sm:px-0">

        {/* HEADER */}
        <header className="mb-14 sm:mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-slate-400 mb-4 sm:mb-6 font-semibold">
            The Collection
          </h2>
          <h1 className="text-3xl sm:text-5xl font-light tracking-tight leading-tight mb-4 sm:mb-6">
            Curated <span className="font-semibold italic">Holdings</span>
          </h1>
          <p className="text-slate-500 font-light max-w-xl leading-relaxed">
            A refined selection of Nigeria's most significant architectural
            residences and strategic commercial assets.
          </p>
        </header>

        {/* FILTER BAR */}
        <div className="mb-12 sm:mb-16 border-y border-slate-100 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-8 sm:gap-12">

            {/* Region */}
            <div className="min-w-[140px]">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-2 sm:mb-3">
                Region
              </label>
              <select
                value={filter.location}
                onChange={(e) => setFilter({ ...filter, location: e.target.value })}
                className="w-full bg-transparent outline-none text-sm font-medium appearance-none cursor-pointer border-b border-slate-200 focus:border-slate-900 pb-1 transition-all"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc.toLowerCase()}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Asset Class */}
            <div className="min-w-[140px]">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-2 sm:mb-3">
                Asset Class
              </label>
              <select
                value={filter.type}
                onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                className="w-full bg-transparent outline-none text-sm font-medium appearance-none cursor-pointer border-b border-slate-200 focus:border-slate-900 pb-1 transition-all"
              >
                {propertyTypes.map(type => (
                  <option key={type} value={type.toLowerCase()}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Price (Desktop only) */}
            <div className="hidden lg:block">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-3">
                Price Ceiling (₦)
              </label>
              <input
                type="number"
                placeholder="No Limit"
                className="bg-transparent border-b border-slate-100 focus:border-slate-900 outline-none text-sm pb-1 w-32 placeholder:text-slate-200"
              />
            </div>

            {/* Reset */}
            <button
              onClick={() =>
                setFilter({
                  type: 'all',
                  location: 'all',
                  minPrice: '',
                  maxPrice: '',
                  bedrooms: 'all',
                })
              }
              className="self-start sm:ml-auto text-[10px] uppercase tracking-widest font-bold border-b-2 border-slate-900 pb-1"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* STATUS */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 sm:mb-12">
          <span className="text-xs text-slate-400 font-light italic">
            Displaying {filteredProperties.length} premier results
          </span>
          <div className="flex gap-4">
            <button className="text-[10px] font-bold uppercase tracking-widest text-slate-900 border border-slate-900 px-4 py-2 hover:bg-slate-900 hover:text-white transition-all">
              Grid
            </button>
            <button className="text-[10px] font-bold uppercase tracking-widest text-slate-300 px-4 py-2">
              Map
            </button>
          </div>
        </div>

        {/* GRID */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 sm:gap-y-16">
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="py-24 sm:py-40 text-center border-t border-slate-50">
            <h3 className="text-xl sm:text-2xl font-light italic text-slate-400 tracking-tight">
              No results match your criteria.
            </h3>
            <button
              onClick={() => setFilter({ type: 'all', location: 'all' })}
              className="mt-6 sm:mt-8 text-xs uppercase tracking-widest font-bold border-b border-slate-900"
            >
              Show all listings
            </button>
          </div>
        )}

        {/* PAGINATION */}
        <div className="mt-20 sm:mt-32 border-t border-slate-100 pt-10 sm:pt-12 flex justify-between items-center">
          <button className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 cursor-not-allowed">
            Previous
          </button>
          <div className="flex gap-6 sm:gap-8">
            <span className="text-xs font-bold border-b border-slate-900">01</span>
            <span className="text-xs text-slate-300">02</span>
            <span className="text-xs text-slate-300">03</span>
          </div>
          <button className="text-[10px] uppercase tracking-[0.3em] font-bold hover:text-slate-400 transition-colors">
            Next
          </button>
        </div>

      </div>
    </div>
  );
};

export default Properties;
