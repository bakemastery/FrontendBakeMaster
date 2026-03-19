
import React from 'react';
import { ShieldCheck, ArrowLeft, ChevronRight, Mail, Factory, ShoppingBag  } from 'lucide-react';
import  IconComponent  from '../shared/IconComponent';

// ==========================================
// 4. B2B (WHOLESALE) VIEW COMPONENTS
// ==========================================
export const B2BView = ({ config, activeCategoryData, setActiveCategoryId, setShowInquiryModal, setAppMode, carouselIndex }) => (
  <>
    {!activeCategoryData && (
      <header className="relative w-full min-h-[80vh] grid grid-cols-1 lg:grid-cols-2 bg-white overflow-hidden">
        <div className="flex flex-col justify-center px-8 md:px-16 py-12 lg:py-0">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-200 mb-6">
              <ShieldCheck size={16} /> ISO & HACCP CERTIFIED
            </div>
            
            {config.content.logo && (
              <div className="w-28 h-28 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-sm border-2 border-gray-100 mb-6 bg-[#FFFDF9] flex items-center justify-center p-1">
                <img src={config.content.logo} alt="Bake Mastery Logo" className="max-w-full max-h-full object-contain" />
              </div>
            )}

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-4" style={{ color: 'var(--color-primary)' }}>{config.content.heroTitle}</h1>
            <p className="text-lg md:text-xl font-medium text-gray-500 mb-8">{config.content.heroSubtitle}</p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#products" className="px-8 py-4 rounded-2xl font-black text-lg shadow-xl text-white transition-all hover:-translate-y-1" style={{ backgroundColor: 'var(--color-primary)' }}>Catalog</a>
              <button onClick={() => setShowInquiryModal(true)} className="px-8 py-4 rounded-2xl font-black text-lg border-4 transition-all hover:bg-gray-50" style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}>Partner</button>
            </div>
            
            {config.content.d2c?.enabled && (
              <div className="pt-6 text-sm font-bold text-gray-400">
                Looking for personal orders? <button onClick={() => setAppMode('d2c')} className="text-amber-600 underline hover:text-amber-700 transition-colors inline-flex items-center gap-1">Shop our retail store <ArrowLeft className="rotate-180" size={14}/></button>
              </div>
            )}
          </div>
        </div>
        <div className="relative overflow-hidden hidden lg:block h-full">
          {config.content.heroCarousel.map((img, idx) => (
            <div key={idx} className={`absolute inset-0 transition-opacity duration-1000 ${carouselIndex === idx ? 'opacity-100' : 'opacity-0'}`}>
              <img src={img} className="w-full h-full object-cover" alt="Production" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white/20"></div>
            </div>
          ))}
        </div>
      </header>
    )}

    <section id="about" className="py-32 px-8 md:px-16 bg-[#F4EDE9] relative z-10">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-20 items-center">
        <div className="xl:col-span-5 space-y-10">
          <div className="text-xs font-black uppercase tracking-[0.4em] text-amber-600">The Bake Mastery Legacy</div>
          <h2 className="text-4xl md:text-6xl font-black leading-none" style={{ color: 'var(--color-primary)' }}>{config.content.about.title}</h2>
          <div className="space-y-6">
            <p className="text-2xl font-bold text-gray-800">{config.content.about.subtitle}</p>
            <p className="text-lg text-gray-600 font-medium">{config.content.about.description}</p>
          </div>
        </div>
        <div className="xl:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-8">
          {config.content.about.pillars.map((p, i) => (
            <div key={i} className="bg-white p-10 rounded-[3rem] shadow-sm hover:shadow-xl transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-amber-500 mb-8 group-hover:scale-110 transition-transform">
                <IconComponent name={p.icon} />
              </div>
              <h3 className="text-xl font-black mb-4" style={{ color: 'var(--color-primary)' }}>{p.title}</h3>
              <p className="text-sm font-bold text-gray-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {!activeCategoryData && (
      <section className="bg-white py-24 px-8 border-y border-gray-100">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {config.content.metrics.map((m, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-20 h-20 mb-6 rounded-[2rem] flex items-center justify-center bg-gray-50 text-amber-600"><IconComponent name={m.icon} /></div>
              <div className="text-5xl font-black mb-2" style={{ color: 'var(--color-primary)' }}>{m.value}</div>
              <div className="text-xs font-black uppercase tracking-widest text-gray-400">{m.label}</div>
            </div>
          ))}
        </div>
      </section>
    )}

    <section id="products" className="py-32 px-8 md:px-16 w-full bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="space-y-6">
          {activeCategoryData && (
            <button onClick={() => setActiveCategoryId(null)} className="flex items-center gap-2 text-amber-600 font-black uppercase text-xs hover:gap-4 transition-all mb-4">
              <ArrowLeft size={16} /> Back to Categories
            </button>
          )}
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter" style={{ color: 'var(--color-primary)' }}>
            {activeCategoryData ? activeCategoryData.title : "Product Portfolio"}
          </h2>
          <p className="text-gray-500 max-w-3xl text-xl font-medium">
            {activeCategoryData ? activeCategoryData.description : "Institutional Excellence delivered through HACCP-aligned production lines."}
          </p>
        </div>
      </div>

      {!activeCategoryData ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {config.content.categories.map((cat) => (
            <div key={cat.id} className="group relative flex flex-col h-[650px] overflow-hidden rounded-[3rem] bg-white border border-gray-100 hover:shadow-2xl transition-all duration-500 cursor-pointer" onClick={() => setActiveCategoryId(cat.id)}>
              <div className="h-[60%] overflow-hidden">
                <img src={cat.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={cat.title} />
              </div>
              <div className="p-10 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-black mb-4 tracking-tight" style={{ color: 'var(--color-primary)' }}>{cat.title}</h3>
                  <p className="text-gray-500 font-medium line-clamp-2">{cat.description}</p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <button onClick={(e) => { e.stopPropagation(); setShowInquiryModal(true); }} className="text-xs font-black uppercase tracking-widest text-amber-600">Wholesale Inquiry</button>
                  <div className="w-12 h-12 rounded-2xl bg-gray-900 text-white flex items-center justify-center group-hover:bg-amber-500 transition-all"><ChevronRight size={24} /></div>
                </div>
              </div>
            </div>
          ))}

          {config.content.d2c?.enabled && (
            <div onClick={() => setAppMode('d2c')} className="group relative flex flex-col h-[650px] overflow-hidden rounded-[3rem] bg-[#FFFBF0] border border-amber-100 hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <div className="h-[60%] overflow-hidden relative">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10" />
                <img src={config.content.d2c.cardImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="D2C Retail" />
                <div className="absolute top-8 right-8 z-20 bg-white/90 backdrop-blur-md text-amber-600 px-4 py-2 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg flex items-center gap-2">
                  <ShoppingBag size={14} /> Retail
                </div>
              </div>
              <div className="p-10 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-black mb-4 tracking-tight text-amber-900">{config.content.d2c.cardTitle}</h3>
                  <p className="text-amber-700/80 font-medium line-clamp-3">{config.content.d2c.cardDescription}</p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-amber-200/50">
                  <span className="text-xs font-black uppercase tracking-widest text-amber-600">{config.content.d2c.buttonText}</span>
                  <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center group-hover:bg-amber-600 transition-all"><ArrowLeft className="rotate-180" size={20} /></div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full animate-in fade-in slide-in-from-bottom-8 duration-500">
          {activeCategoryData.items.map((item, idx) => (
            <div key={idx} className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h4 className="text-xl font-black mb-1 leading-tight" style={{ color: 'var(--color-primary)' }}>{item.name}</h4>
                <p className="text-[10px] font-black uppercase tracking-widest text-amber-600 mb-6">{item.sub}</p>
                <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black">₹{item.price}</span>
                    <span className="text-[10px] text-gray-400 font-bold ml-1">/{item.unit}</span>
                  </div>
                  <button onClick={() => setShowInquiryModal(true)} className="p-3 bg-gray-50 rounded-xl hover:bg-amber-50 transition-colors"><Mail size={18} /></button>
                </div>
              </div>
            </div>
          ))}
          <div className="bg-amber-500 rounded-[2rem] p-8 flex flex-col justify-center items-center text-center text-white space-y-6">
            <Factory size={40} />
            <h4 className="text-2xl font-black leading-tight">Custom Recipe?</h4>
            <p className="text-sm font-bold opacity-90">Private-label R&D for institutional partners.</p>
            <button onClick={() => setShowInquiryModal(true)} className="w-full py-4 bg-white text-amber-600 font-black rounded-xl hover:scale-105 transition-all text-sm uppercase">Inquire</button>
          </div>
        </div>
      )}
    </section>
  </>
);

export default B2BView