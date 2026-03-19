import React from 'react';
import { ShoppingCart, X, ShoppingBag, Minus, Plus } from 'lucide-react';

export const CartDrawer = ({ isCartOpen, setIsCartOpen, cart, updateCartQty, cartTotal }) => (
  <div className={`fixed inset-y-0 right-0 z-[100] w-full md:w-96 bg-white shadow-2xl transform transition-transform duration-500 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2"><ShoppingCart size={24} /> Your Cart</h2>
        <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><X /></button>
      </div>
      
      <div className="flex-grow overflow-y-auto p-6 space-y-6">
        {cart.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            <ShoppingBag size={48} className="mx-auto mb-4 opacity-50" />
            <p>Your cart is empty.</p>
          </div>
        ) : (
          cart.map(item => (
            <div key={item.id} className="flex gap-4">
              <img src={item.img} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-gray-900 leading-tight">{item.name}</h4>
                  <p className="text-amber-600 font-black mt-1">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateCartQty(item.id, -1)} className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center hover:bg-gray-200"><Minus size={14}/></button>
                  <span className="font-bold text-sm w-4 text-center">{item.qty}</span>
                  <button onClick={() => updateCartQty(item.id, 1)} className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center hover:bg-gray-200"><Plus size={14}/></button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-500 font-bold">Total</span>
            <span className="text-2xl font-black text-gray-900">₹{cartTotal}</span>
          </div>
          <button className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-black text-lg transition-colors shadow-lg shadow-amber-500/30">Checkout</button>
        </div>
      )}
    </div>
  </div>
);

export default CartDrawer