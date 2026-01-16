import React from 'react';
import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  const formatPrice = (price) => {
    if (!price) return "";
    if (price >= 1000000000) return `₦${(price / 1000000000).toFixed(1)}B`;
    if (price >= 1000000) return `₦${(price / 1000000).toFixed(1)}M`;
    return `₦${price.toLocaleString()}`;
  };

  return (
    <div className="group bg-transparent overflow-hidden">
      {/* Image Container - Aspect ratio focus */}
      <Link to={`/property/${property.id}`} className="block relative aspect-[4/5] overflow-hidden mb-6 bg-slate-100">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        
        {/* Minimalist Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-2">
          <span className="bg-white/90 backdrop-blur-sm text-slate-900 px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
            {property.status}
          </span>
          {property.isFeatured && (
            <span className="bg-slate-900 text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
              Featured
            </span>
          )}
        </div>
      </Link>

      {/* Content - Vertical Typography Layout */}
      <div className="flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-light tracking-tight text-slate-900 group-hover:text-slate-500 transition-colors">
            {property.title}
          </h3>
          <p className="text-sm font-semibold tracking-tighter">
            {property.rentPrice ? `₦${property.rentPrice.toLocaleString()}/mo` : formatPrice(property.price)}
          </p>
        </div>

        <p className="text-xs text-slate-400 uppercase tracking-widest mb-6">
          {property.location}
        </p>

        {/* Minimalist Specs - Single Line separation */}
        <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium">{property.bedrooms}</span>
            <span className="text-[10px] uppercase tracking-tighter text-slate-400">Beds</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium">{property.bathrooms}</span>
            <span className="text-[10px] uppercase tracking-tighter text-slate-400">Baths</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium">{property.area}</span>
            <span className="text-[10px] uppercase tracking-tighter text-slate-400">{property.areaUnit}</span>
          </div>
        </div>

        {/* Action - Simplified to a single text-based link */}
        <Link
          to={`/property/${property.id}`}
          className="mt-4 text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 flex items-center gap-2 group-hover:gap-4 transition-all"
        >
          View Portfolio 
          <span>→</span>
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;