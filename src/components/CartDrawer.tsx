import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

export function CartDrawer({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeFromCart 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  cart: any[];
  updateQuantity: (id: number, delta: number) => void;
  removeFromCart: (id: number) => void;
}) {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 150 : 0;
  const total = subtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0a0a0a]/80 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#050505] border-l border-white/10 z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5 pb-6">
              <h2 className="text-xl font-bold text-white uppercase tracking-wider flex items-center">
                <ShoppingBag className="w-5 h-5 mr-3 text-amber-500" />
                Your Order
              </h2>
              <button 
                onClick={onClose}
                className="text-white/50 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <ShoppingBag className="w-16 h-16 mb-4 text-white/20" />
                  <p className="text-white">Your cart is empty.</p>
                  <p className="text-sm mt-2 font-mono uppercase tracking-widest text-amber-500">Go add some fire.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-center bg-[#0a0a0a] p-3 rounded-sm border border-white/5">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-sm" />
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-sm mb-1">{item.name}</h4>
                      <p className="text-amber-500 font-bold text-sm">KES {item.price}</p>
                      
                      <div className="flex items-center space-x-3 mt-3">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 flex items-center justify-center bg-white/5 text-white hover:bg-white/10 rounded-sm transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-white text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 flex items-center justify-center bg-white/5 text-white hover:bg-white/10 rounded-sm transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-white/20 hover:text-red-500 transition-colors p-2"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {cart.length > 0 && (
              <div className="border-t border-white/5 p-6 bg-[#0a0a0a]">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Subtotal</span>
                    <span>KES {subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-white/60">
                    <span>Delivery Estimate</span>
                    <span>KES {deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-white pt-3 border-t border-white/10">
                    <span>Total</span>
                    <span className="text-amber-500">KES {total}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button onClick={() => {
                    alert('Redirecting to checkout / M-Pesa prompt...');
                    onClose();
                  }} className="w-full bg-amber-500 hover:bg-amber-400 text-[#0a0a0a] py-4 rounded-sm font-bold tracking-widest uppercase transition-colors text-sm">
                    Checkout Now
                  </button>
                  <button onClick={() => {
                    const message = encodeURIComponent(`Hello Lurambi Fish Grill, I'd like to order:\n\n${cart.map(c => `${c.quantity}x ${c.name}`).join('\n')}\n\nTotal: KES ${total}`);
                    window.open(`https://wa.me/254700000000?text=${message}`);
                  }} className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-sm font-bold tracking-widest uppercase transition-colors text-sm flex items-center justify-center">
                    Order via WhatsApp
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
