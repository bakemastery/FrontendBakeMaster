import React from 'react';
import { Factory, ShoppingBag, ArrowLeft, ShoppingCart, Settings, Menu } from 'lucide-react';

export const Navigation = ({ config, appMode, setAppMode, setActiveCategoryId, setIsCartOpen, cartItemCount, setIsEditorOpen }) => (
  <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 px-8 md:px-12 h-24 flex justify-between items-center shadow-sm">
    <div className="flex items-center gap-4 cursor-pointer group" onClick={() => { setAppMode('b2b'); setActiveCategoryId(null); }}>
      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[var(--color-primary)] flex items-center justify-center bg-white transition-transform group-hover:rotate-12 group-hover:scale-110">
        {config.content.logo ? (
          <img src={config.content.logo} alt="Logo" className="w-full h-full object-cover" />
        ) : (
          <Factory size={28} className="text-[var(--color-primary)]" />
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-2xl md:text-3xl font-black tracking-tighter leading-none" style={{ color: 'var(--color-primary)' }}>{config.content.brandName.toUpperCase()}</span>
        {appMode === 'd2c' && <span className="text-xs font-black text-amber-500 tracking-widest uppercase">Retail Shop</span>}
      </div>
    </div>
    
    <div className="hidden md:flex gap-12 items-center">
      {appMode === 'b2b' ? (
        <>
          {['About', 'Products', 'Standards'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-base font-black uppercase tracking-widest text-gray-800 hover:text-amber-600 transition-all hover:scale-110">
              {item}
            </a>
          ))}
          {config.content.d2c?.enabled && (
            <button onClick={() => setAppMode('d2c')} className="flex items-center gap-2 px-6 py-3 bg-amber-50 text-amber-700 border border-amber-200 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-amber-100 hover:scale-105 transition-all">
              <ShoppingBag size={16} /> Retail Store
            </button>
          )}
        </>
      ) : (
        <>
          <button onClick={() => setAppMode('b2b')} className="text-base font-black uppercase tracking-widest text-gray-500 hover:text-amber-600 transition-all flex items-center gap-2">
            <ArrowLeft size={16}/> Back to Wholesale
          </button>
          <button onClick={() => setIsCartOpen(true)} className="relative flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-700 rounded-xl hover:bg-amber-200 transition-colors">
            <ShoppingCart size={20} />
            {cartItemCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">{cartItemCount}</span>}
          </button>
        </>
      )}
      <button onClick={() => setIsEditorOpen(true)} className="p-3 text-gray-400 hover:bg-gray-50 rounded-xl transition-all">
        <Settings size={22} />
      </button>
    </div>

    <div className="flex md:hidden items-center gap-4">
       {appMode === 'd2c' && (
         <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-gray-800">
           <ShoppingCart size={24} />
           {cartItemCount > 0 && <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">{cartItemCount}</span>}
         </button>
       )}
       <button className="p-2 text-gray-800"><Menu size={24}/></button>
    </div>
  </nav>
);

export default Navigation