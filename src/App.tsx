import React, { useState } from 'react';
import { Route, Switch } from 'wouter';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Reservation } from './pages/Reservation';
import { Admin } from './pages/Admin';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-amber-500 selection:text-[#0a0a0a]">
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      
      <CartDrawer 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/menu">
            {() => <Menu addToCart={addToCart} />}
          </Route>
          <Route path="/reservation" component={Reservation} />
          <Route path="/admin" component={Admin} />
          
          {/* About/Contact stand-ins using Home for this demo version to prevent breaking */}
          <Route path="/about" component={Home} />
          <Route path="/contact" component={Home} />
          <Route>
            {() => (
              <div className="pt-40 text-center pb-20 min-h-screen">
                <h1 className="text-4xl text-amber-500 font-bold">404</h1>
                <p>Page Not Found</p>
              </div>
            )}
          </Route>
        </Switch>
      </main>

      <Footer />

      {/* Floating WhatsApp Action */}
      <a
        href="https://wa.me/254700000000"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-lg shadow-black/50 hover:scale-110 hover:shadow-[#25D366]/30 transition-all duration-300 flex items-center justify-center group"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M12.031 0C5.385 0 0 5.386 0 12.032c0 2.13.551 4.215 1.597 6.046L.2 24l6.09-1.594c1.78.96 3.812 1.465 5.736 1.465h.005c6.645 0 12.03-5.386 12.03-12.032 0-3.219-1.253-6.245-3.528-8.52a11.968 11.968 0 00-8.498-3.319zm0 2.023c2.68 0 5.197 1.042 7.091 2.937 1.894 1.893 2.936 4.412 2.936 7.09 0 5.525-4.492 10.02-10.027 10.02h-.004c-1.802 0-3.568-.485-5.116-1.405l-.367-.218-3.799.997 1.01-3.7-.238-.38A9.972 9.972 0 011.996 12.03c0-5.525 4.5-10.007 10.035-10.007zM8.347 6.942c-.229-.508-.47-.518-.686-.528-.178-.008-.38-.008-.582-.008a1.116 1.116 0 00-.814.382c-.28.281-1.071 1.048-1.071 2.556 0 1.508 1.096 2.964 1.25 3.168.152.204 2.164 3.3 5.244 4.63h.001c.732.316 1.303.504 1.748.646.736.233 1.406.2 1.936.12.593-.089 1.821-.745 2.076-1.466.255-.72.255-1.336.178-1.466-.076-.127-.28-.204-.586-.356-.305-.153-1.822-.897-2.103-.999-.28-.1-.482-.153-.686.152-.204.305-.788.999-.966 1.203-.178.204-.356.23-.661.076-.305-.152-1.303-.48-2.483-1.533-.918-.819-1.536-1.83-1.714-2.135-.178-.305-.02-.47.133-.622.138-.138.305-.356.458-.535.153-.178.204-.305.305-.508.102-.204.05-.382-.025-.535-.077-.152-.686-1.656-.942-2.268z" />
        </svg>
      </a>
    </div>
  );
}
