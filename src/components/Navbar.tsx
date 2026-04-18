import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export function Navbar({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservation' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
          isScrolled 
            ? "bg-[#0a0a0a]/90 backdrop-blur-md border-white/5 py-4 shadow-lg shadow-black/20" 
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-500">
                <span className="text-[#0a0a0a] font-bold text-xl -rotate-45 group-hover:-rotate-90 transition-transform duration-500">L</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-none tracking-wider uppercase">Lurambi</span>
                <span className="text-amber-500 text-[10px] uppercase tracking-[0.2em] font-medium leading-none mt-1">Fish Grill</span>
              </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.path} className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors relative group",
                  location === link.path ? "text-amber-500" : "text-white/70 hover:text-white"
                )}>
                  {link.name}
                  {location === link.path && (
                    <motion.div 
                      layoutId="nav-indicator"
                      className="absolute -bottom-2 left-0 right-0 h-[2px] bg-amber-500"
                    />
                  )}
                  {location !== link.path && (
                    <div className="absolute -bottom-2 left-0 right-0 h-[2px] bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button 
              onClick={onCartClick}
              className="relative p-2 text-white/80 hover:text-white transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-0 right-0 w-4 h-4 bg-amber-500 text-[#0a0a0a] text-[10px] font-bold flex items-center justify-center rounded-full"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            <div className="hidden md:block">
              <Link href="/menu" className="bg-amber-500 hover:bg-amber-400 text-[#0a0a0a] px-5 py-2.5 rounded-sm font-semibold text-sm tracking-wide uppercase transition-colors">
                  Order Now
              </Link>
            </div>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-xl pt-24 pb-8 px-4 flex flex-col justify-between md:hidden border-b border-white/10"
          >
            <nav className="flex flex-col space-y-6 text-center mt-10">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.path} className={cn(
                    "text-2xl font-light tracking-wider uppercase",
                    location === link.path ? "text-amber-500 font-medium" : "text-white/80"
                  )}>
                    {link.name}
                </Link>
              ))}
            </nav>
            
            <div className="flex flex-col gap-4 mt-12 px-6">
              <Link href="/menu" className="w-full bg-amber-500 text-[#0a0a0a] py-4 flex justify-center rounded-sm font-bold tracking-widest uppercase">
                  Order Now
              </Link>
              <Link href="/reservation" className="w-full bg-white/5 border border-white/10 text-white py-4 flex justify-center rounded-sm font-bold tracking-widest uppercase">
                  Book Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
