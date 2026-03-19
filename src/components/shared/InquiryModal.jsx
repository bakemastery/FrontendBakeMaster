import React from 'react';
import { Phone, Mail } from 'lucide-react';

export const InquiryModal = ({ showInquiryModal, setShowInquiryModal, config }) => {
  if (!showInquiryModal) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowInquiryModal(false)}></div>
      <div className="relative bg-white rounded-3xl p-10 max-w-xl w-full shadow-2xl">
        <h3 className="text-3xl font-black mb-8" style={{ color: 'var(--color-primary)' }}>Wholesale Inquiry</h3>
        <div className="space-y-6">
          <div className="flex items-center gap-6 p-6 rounded-2xl bg-gray-50">
            <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600"><Phone size={24} /></div>
            <div><p className="text-xs font-black uppercase text-gray-400">Call Us</p><p className="text-xl font-black">{config.content.contact.phone}</p></div>
          </div>
          <div className="flex items-center gap-6 p-6 rounded-2xl bg-gray-50">
            <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600"><Mail size={24} /></div>
            <div><p className="text-xs font-black uppercase text-gray-400">Email Us</p><p className="text-xl font-black">{config.content.contact.email}</p></div>
          </div>
        </div>
        <button onClick={() => setShowInquiryModal(false)} className="mt-10 w-full py-4 bg-gray-900 text-white rounded-xl font-black">Close</button>
      </div>
    </div>
  );
};

export default InquiryModal