
import React from 'react';
import { Sparkles, CheckCircle2, Clock, Truck, Star, Plus } from 'lucide-react';

// ==========================================
// 5. D2C (RETAIL) VIEW COMPONENTS
// ==========================================
export const D2CView = ({ config, addToCart }) => (
  <div className="bg-[#FFFDF9] min-h-screen flex flex-col">
    {config.content.d2c.promo && (
      <div className="bg-amber-600 text-white text-xs md:text-sm font-bold py-3 px-4 text-center flex items-center justify-center gap-2">
        <Sparkles size={16} /> 
        {config.content.d2c.promo.text} 
        <span className="bg-white text-amber-900 px-2 py-1 rounded-md ml-2 tracking-widest">{config.content.d2c.promo.code}</span>
      </div>
    )}

    <header className="relative py-32 px-8 md:px-16 text-center flex-col flex justify-center items-center overflow-hidden min-h-[60vh]">
      <div className="absolute inset-0 z-0">
        <img src={config.content.d2c.heroBg || config.content.heroCarousel[0]} className="w-full h-full object-cover" alt="Retail Hero" />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest bg-white/10 text-white border border-white/20 backdrop-blur-md">
          <CheckCircle2 size={14} className="text-amber-400" /> Home Delivery Now Available
        </div>
        <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-white mb-6 drop-shadow-lg">
          {config.content.d2c.heroTitle}
        </h1>
        <p className="text-xl font-medium text-gray-200 drop-shadow-md">
          {config.content.d2c.heroSubtitle}
        </p>
      </div>
    </header>

    {config.content.d2c.features && (
      <div className="bg-white border-b border-gray-100 py-8 px-8 md:px-16 relative z-20 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {config.content.d2c.features.map((feature, idx) => {
            const Icon = { Clock, Truck, Sparkles }[feature.icon] || Star;
            return (
              <div key={idx} className="flex items-center gap-4 px-6 w-full justify-center md:justify-start pt-4 md:pt-0 first:pt-0">
                <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Icon size={24} />
                </div>
                <span className="font-bold text-gray-700">{feature.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    )}

    <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto flex-grow">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-black text-gray-900 mb-2">Our Signature Collection</h2>
          <p className="text-gray-500 font-medium">Handcrafted with premium ingredients, baked fresh to order.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {config.content.d2c.products.map((product) => (
          <div key={product.id} className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col relative">
            {product.badge && (
              <div className="absolute top-4 left-4 z-10 bg-gray-900 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md">
                {product.badge}
              </div>
            )}
            
            <div className="aspect-[4/3] overflow-hidden bg-gray-50 relative">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
            
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-black text-gray-900 leading-tight">{product.name}</h3>
              </div>
              {product.weight && <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-4">{product.weight}</p>}
              
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 font-bold uppercase">Price</span>
                  <span className="text-2xl font-black text-gray-900">₹{product.price}</span>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  className="h-12 px-6 bg-amber-500 text-white rounded-xl flex items-center justify-center gap-2 font-black text-sm hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-0.5"
                >
                  <Plus size={18} /> Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default D2CView