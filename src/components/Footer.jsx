import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white text-slate-900 border-t border-gray-100">
      <div className="container-custom px-6 sm:px-0 py-16 sm:py-24">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16">

          {/* Brand */}
          <div className="md:col-span-4 text-center md:text-left">
            <Link to="/" className="inline-block mb-6">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tighter">
                ELITE<span className="font-light italic">REALTY</span>
              </h2>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs mx-auto md:mx-0">
              Nigeria's premier consultancy for high-value residential and
              commercial real estate. Established 2010.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 text-center md:text-left">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 mb-6 sm:mb-8">
              Navigation
            </h3>
            <ul className="space-y-3 text-xs tracking-widest uppercase">
              {['Properties', 'Services', 'Studio', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 text-center md:text-left">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 mb-6 sm:mb-8">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-500 font-light">
              <li>Lagos | Abuja | PH</li>
              <li>+234 900 888 7777</li>
              <li className="underline underline-offset-4 text-slate-900">
                info@elitereality.ng
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3 text-center md:text-left">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 mb-6 sm:mb-8">
              Newsletter
            </h3>
            <form className="relative max-w-sm mx-auto md:mx-0">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-transparent border-b border-slate-200 py-3 text-sm focus:border-slate-900 outline-none transition-colors placeholder:text-slate-300 font-light"
              />
              <button
                type="submit"
                className="absolute right-0 bottom-3 text-xs uppercase tracking-widest font-bold hover:text-slate-400 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
            &copy; {new Date().getFullYear()} Elite Reality Nigeria
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-slate-400">
            <a href="#" className="hover:text-slate-900">Privacy</a>
            <a href="#" className="hover:text-slate-900">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
