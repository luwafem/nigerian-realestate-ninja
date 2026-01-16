import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white text-slate-900 pt-32 pb-24">
      <div className="container-custom">
        {/* Minimalist Header */}
        <header className="max-w-3xl mb-24">
          <h2 className="text-xs uppercase tracking-[0.4em] text-slate-400 mb-8 font-semibold">Concierge</h2>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-tight">
            Begin Your <br />
            <span className="font-semibold italic text-slate-800">Acquisition</span>
          </h1>
          <p className="mt-8 text-lg text-slate-500 font-light max-w-xl">
            Our advisors are available for private consultations regarding premium listings and investment strategy.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          {/* Contact Form - "The Invisible Box" */}
          <div className="lg:col-span-7">
            <form className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative border-b border-slate-200 focus-within:border-slate-900 transition-colors py-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    onChange={handleChange}
                    className="w-full bg-transparent outline-none text-sm placeholder:text-slate-200"
                    placeholder="e.g. Tunde Balogun"
                  />
                </div>
                <div className="relative border-b border-slate-200 focus-within:border-slate-900 transition-colors py-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    onChange={handleChange}
                    className="w-full bg-transparent outline-none text-sm placeholder:text-slate-200"
                    placeholder="email@address.com"
                  />
                </div>
              </div>

              <div className="relative border-b border-slate-200 focus-within:border-slate-900 transition-colors py-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">Inquiry Type</label>
                <select 
                  name="subject" 
                  className="w-full bg-transparent outline-none text-sm appearance-none cursor-pointer"
                >
                  <option>Private Portfolio Management</option>
                  <option>Luxury Residential Sales</option>
                  <option>Commercial Advisory</option>
                  <option>General Correspondence</option>
                </select>
              </div>

              <div className="relative border-b border-slate-200 focus-within:border-slate-900 transition-colors py-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  className="w-full bg-transparent outline-none text-sm placeholder:text-slate-200 resize-none"
                  placeholder="How may we assist you?"
                />
              </div>

              <button className="text-xs uppercase tracking-[0.3em] font-bold bg-slate-900 text-white px-12 py-5 hover:bg-slate-700 transition-all">
                Send Request
              </button>
            </form>
          </div>

          {/* Sidebar Information - Typographic Layout */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-20">
            {/* Offices */}
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8">Global Offices</h3>
              <div className="space-y-10">
                {[
                  { city: 'Lagos', street: 'Victoria Island', tel: '+234 1 123 4567' },
                  { city: 'Abuja', street: 'Maitama District', tel: '+234 9 876 5432' }
                ].map((office, i) => (
                  <div key={i} className="group cursor-default">
                    <h4 className="text-sm font-semibold mb-2 uppercase tracking-tighter">{office.city}</h4>
                    <p className="text-xs text-slate-400 font-light mb-1">{office.street}</p>
                    <p className="text-xs text-slate-500">{office.tel}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Channels */}
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8">Direct Channels</h3>
              <div className="space-y-4">
                <p className="text-sm border-b border-slate-100 pb-4 flex justify-between">
                  <span className="text-slate-400 font-light">Email</span>
                  <span className="font-medium underline underline-offset-4">info@elitereality.ng</span>
                </p>
                <p className="text-sm border-b border-slate-100 pb-4 flex justify-between">
                  <span className="text-slate-400 font-light">Instagram</span>
                  <span className="font-medium uppercase tracking-widest text-[10px]">@elite.realty.ng</span>
                </p>
              </div>
            </div>

            {/* Emergency Status */}
            <div className="pt-8 border-t border-slate-900">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2">After Hours Support</p>
              <p className="text-2xl font-light tracking-tighter">+234 800 999 8888</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;