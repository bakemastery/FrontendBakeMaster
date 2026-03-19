import React from 'react';
import { Factory, MapPin, Phone, Mail } from 'lucide-react';

export const Footer = ({ config }) => (
  <footer className="bg-white pt-32 pb-16 px-8 md:px-16 border-t border-gray-100">
    <div className="flex flex-col xl:flex-row justify-between gap-24 mb-24">
      <div className="max-w-xl space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white bg-[var(--color-primary)]"><Factory size={24} /></div>
          <span className="text-2xl font-black uppercase" style={{ color: 'var(--color-primary)' }}>{config.content.brandName}</span>
        </div>
        <p className="text-xl text-gray-500 font-bold leading-relaxed">Redefining institutional baking through 40+ years of global mastery.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-20">
        <div>
          <h5 className="font-black mb-10 text-xs text-gray-300 uppercase tracking-widest">Contact</h5>
          <div className="space-y-6 font-bold text-gray-600">
            <div className="flex gap-4"><MapPin className="text-amber-500 shrink-0" /> <span className="text-sm">{config.content.contact.address}</span></div>
            <div className="flex gap-4"><Phone className="text-amber-500 shrink-0" /> <span className="text-sm">{config.content.contact.phone}</span></div>
            <div className="flex gap-4"><Mail className="text-amber-500 shrink-0" /> <span className="text-sm">{config.content.contact.email}</span></div>
          </div>
        </div>
        <div>
          <h5 className="font-black mb-10 text-xs text-gray-300 uppercase tracking-widest">Enterprise</h5>
          <ul className="space-y-4 text-sm font-black text-gray-400">
            <li className="hover:text-amber-600 cursor-pointer transition-all">HACCP Policy</li>
            <li className="hover:text-amber-600 cursor-pointer transition-all">Vendor Network</li>
            <li className="hover:text-amber-600 cursor-pointer transition-all">Sustainability</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="border-t border-gray-50 pt-10 flex justify-between items-center text-[10px] font-black text-gray-300 tracking-[0.4em]">
      <p>© 2026 MNV BAKE MASTERY PVT LTD.</p>
      <p>ISO 22000 | HACCP CERTIFIED</p>
    </div>
  </footer>
);

export default Footer