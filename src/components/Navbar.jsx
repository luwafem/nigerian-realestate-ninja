import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bars2Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="container-custom px-6 sm:px-0 py-4 sm:py-6">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link to="/" className="group">
            <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900 group-hover:text-slate-500 transition-colors">
              ELITE<span className="font-light italic">REALTY</span>
            </h1>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {['Properties', 'Services', 'About', 'Contact'].map((item) => (
              <Link
                key={item}
                to={`/${item.toLowerCase()}`}
                className="text-xs uppercase tracking-[0.2em] text-slate-600 hover:text-slate-900 transition-colors"
              >
                {item}
              </Link>
            ))}
            <button className="text-xs uppercase tracking-[0.2em] font-semibold border border-slate-900 px-6 py-2 hover:bg-slate-900 hover:text-white transition-all">
              Consult
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 -mr-2 text-slate-900"
            aria-label="Open menu"
          >
            <Bars2Icon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`md:hidden fixed inset-0 bg-white z-50 transition-transform duration-300 ease-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Close */}
        <div className="flex justify-end px-6 pt-6">
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-slate-900"
            aria-label="Close menu"
          >
            <XMarkIcon className="h-7 w-7" />
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col items-center justify-center h-full space-y-8 -mt-12">
          {['Properties', 'Services', 'About', 'Contact'].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-light tracking-widest text-slate-900"
            >
              {item}
            </Link>
          ))}

          <button className="mt-10 text-xs uppercase tracking-[0.35em] font-bold border-b border-slate-900 pb-2">
            Book Consultation
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
