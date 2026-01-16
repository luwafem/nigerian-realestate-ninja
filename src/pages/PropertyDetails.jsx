import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { properties } from '../data/properties';

const PropertyDetails = () => {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  const property = properties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="pt-32 text-center font-light">
        Listing not found.
      </div>
    );
  }

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="bg-white text-slate-900 pt-24 sm:pt-32 pb-16 sm:pb-24">
      <div className="container-custom px-6 sm:px-0">

        {/* GALLERY */}
        <div className="w-full mb-6 sm:mb-4">
          <div className="aspect-[4/3] sm:aspect-[21/9] bg-slate-100 overflow-hidden">
            <img
              src={property.images[activeImage]}
              className="w-full h-full object-cover transition-all duration-700"
              alt={property.title}
            />
          </div>
        </div>

        {/* THUMBNAILS */}
        <div className="flex sm:grid sm:grid-cols-6 gap-4 mb-12 sm:mb-16 overflow-x-auto sm:overflow-visible pb-2">
          {property.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(idx)}
              className={`shrink-0 sm:shrink aspect-video w-28 sm:w-auto overflow-hidden transition-all ${
                activeImage === idx
                  ? 'ring-1 ring-slate-900 ring-offset-2 opacity-100'
                  : 'opacity-40 hover:opacity-100'
              }`}
            >
              <img src={img} className="w-full h-full object-cover" alt="View" />
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">

          <div className="flex-1 space-y-16 sm:space-y-24">

            {/* HEADER */}
            <header className="border-b border-slate-100 pb-10 sm:pb-12">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-10 sm:mb-12">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-slate-400 font-bold mb-3">
                    {property.location} • {property.type}
                  </p>
                  <h1 className="text-3xl sm:text-5xl font-light tracking-tight leading-tight">
                    {property.title}
                  </h1>
                </div>
                <div className="sm:text-right">
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tighter italic">
                    {property.rentPrice
                      ? `${formatCurrency(property.rentPrice)}/mo`
                      : formatCurrency(property.price)}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-1 sm:mt-2 font-bold">
                    List Price
                  </p>
                </div>
              </div>

              {/* SPECS */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-12">
                {[
                  ['Bedrooms', `${property.bedrooms} Units`],
                  ['Bathrooms', `${property.bathrooms} Full`],
                  ['Square Feet', property.area.toLocaleString()],
                  ['Year Built', property.yearBuilt],
                ].map(([label, value]) => (
                  <div key={label}>
                    <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">
                      {label}
                    </span>
                    <span className="text-lg sm:text-xl font-medium">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </header>

            {/* DESCRIPTION */}
            <section>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 sm:mb-8">
                The Residence
              </h3>
              <p className="text-lg sm:text-xl font-light leading-relaxed text-slate-600 italic max-w-3xl">
                {property.description}
              </p>
            </section>

            {/* AMENITIES */}
            <section>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 sm:mb-8">
                Features & Amenities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 sm:gap-y-6 gap-x-16 sm:gap-x-20">
                {property.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center text-sm text-slate-500 font-light border-b border-slate-50 pb-4"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-900 rounded-full mr-4 opacity-20" />
                    {feature}
                  </div>
                ))}
              </div>
            </section>

            {/* VIEWING CTA */}
            <section className="bg-slate-900 text-white p-8 sm:p-12 md:p-20">
              <div className="max-w-xl">
                <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-5 opacity-60">
                  Private Access
                </h3>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight mb-6 sm:mb-8">
                  Schedule a Viewing
                </h2>
                <p className="text-slate-400 mb-8 sm:mb-12 font-light leading-relaxed">
                  Arrange a private walk-through of this property with our
                  specialist. Select your preferred date and time.
                </p>
                <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="date"
                    className="bg-transparent border-b border-slate-700 py-3 outline-none focus:border-white transition-colors text-sm"
                  />
                  <input
                    type="time"
                    className="bg-transparent border-b border-slate-700 py-3 outline-none focus:border-white transition-colors text-sm"
                  />
                  <button className="sm:col-span-2 mt-6 sm:mt-8 bg-white text-slate-900 text-[10px] font-bold uppercase tracking-[0.3em] py-4 sm:py-5 hover:bg-slate-200 transition-all">
                    Request Appointment
                  </button>
                </form>
              </div>
            </section>
          </div>

          {/* AGENT — INLINE ON MOBILE */}
          <aside className="w-full lg:w-80 shrink-0">
            <div className="lg:sticky lg:top-32 p-8 sm:p-10 border border-slate-100 bg-white">
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 sm:mb-10">
                Portfolio Agent
              </h3>

              <div className="flex items-center mb-8 sm:mb-10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-100 rounded-full mr-4 overflow-hidden grayscale">
                  <img
                    src={property.agent.image}
                    className="w-full h-full object-cover"
                    alt="Agent"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-tight">
                    {property.agent.name}
                  </p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
                    Direct Advisor
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="block text-center w-full bg-slate-900 text-white text-[10px] font-bold uppercase tracking-[0.2em] py-4 sm:py-5"
                >
                  Call {property.agent.phone}
                </a>
                <button className="w-full border border-slate-200 text-slate-900 text-[10px] font-bold uppercase tracking-[0.2em] py-4 sm:py-5 hover:bg-slate-50">
                  Email Inquiry
                </button>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
