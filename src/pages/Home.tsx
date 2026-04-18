import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Star, Clock, MapPin } from 'lucide-react';
import { Link } from 'wouter';

export function Home() {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1200], ['0%', '20%']);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]">
          {/* Main Background Image - Using descriptive unspash for grilled fish/fire */}
          <motion.div 
            className="absolute top-[-20%] left-0 right-0 bottom-[-20%] opacity-40 bg-cover bg-center mix-blend-luminosity will-change-transform"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2574&auto=format&fit=crop")',
              y: backgroundY
            }}
          />
          {/* Fire/Gold overlay gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-[#0a0a0a]/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center mt-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center space-x-2 border border-amber-500/30 bg-amber-500/10 backdrop-blur-sm px-4 py-1.5 rounded-full mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">Kakamega\'s Finest</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] mb-8"
          >
            Taste the Fire <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600 italic font-medium pr-2">
              of Lurambi.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/70 mb-12"
          >
            Premium fresh fish, locally sourced. Grilled to perfection with our signature spices. An unmatched dining experience.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap max-w-3xl mx-auto"
          >
            <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 bg-[#25D366] text-white font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-[#20bd5a] transition-all flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.2)] hover:shadow-[0_0_30px_rgba(37,211,102,0.4)]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 mr-3">
                <path d="M12.031 0C5.385 0 0 5.386 0 12.032c0 2.13.551 4.215 1.597 6.046L.2 24l6.09-1.594c1.78.96 3.812 1.465 5.736 1.465h.005c6.645 0 12.03-5.386 12.03-12.032 0-3.219-1.253-6.245-3.528-8.52a11.968 11.968 0 00-8.498-3.319zm0 2.023c2.68 0 5.197 1.042 7.091 2.937 1.894 1.893 2.936 4.412 2.936 7.09 0 5.525-4.492 10.02-10.027 10.02h-.004c-1.802 0-3.568-.485-5.116-1.405l-.367-.218-3.799.997 1.01-3.7-.238-.38A9.972 9.972 0 011.996 12.03c0-5.525 4.5-10.007 10.035-10.007zM8.347 6.942c-.229-.508-.47-.518-.686-.528-.178-.008-.38-.008-.582-.008a1.116 1.116 0 00-.814.382c-.28.281-1.071 1.048-1.071 2.556 0 1.508 1.096 2.964 1.25 3.168.152.204 2.164 3.3 5.244 4.63h.001c.732.316 1.303.504 1.748.646.736.233 1.406.2 1.936.12.593-.089 1.821-.745 2.076-1.466.255-.72.255-1.336.178-1.466-.076-.127-.28-.204-.586-.356-.305-.153-1.822-.897-2.103-.999-.28-.1-.482-.153-.686.152-.204.305-.788.999-.966 1.203-.178.204-.356.23-.661.076-.305-.152-1.303-.48-2.483-1.533-.918-.819-1.536-1.83-1.714-2.135-.178-.305-.02-.47.133-.622.138-.138.305-.356.458-.535.153-.178.204-.305.305-.508.102-.204.05-.382-.025-.535-.077-.152-.686-1.656-.942-2.268z" />
              </svg>
              Order via WhatsApp
            </a>
            <Link href="/menu" className="w-full sm:w-auto px-8 py-4 bg-amber-500 text-[#0a0a0a] font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-amber-400 transition-colors flex items-center justify-center">
                Full Menu
            </Link>
            <Link href="/reservation" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-white/5 transition-colors flex items-center justify-center">
                Book a Table
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Section / Why Choose Us */}
      <section className="py-24 bg-[#0a0a0a] relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/5 pb-24">
            <div className="text-center space-y-4">
               <div className="w-16 h-16 mx-auto bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500">
                  <Star className="w-8 h-8" />
               </div>
               <h3 className="text-white font-bold text-lg uppercase tracking-wider">Premium Catch</h3>
               <p className="text-white/60 text-sm leading-relaxed">Daily sourced fresh fish directly from lake fishermen, ensuring the highest quality in every bite.</p>
            </div>
            <div className="text-center space-y-4">
               <div className="w-16 h-16 mx-auto bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                  </svg>
               </div>
               <h3 className="text-white font-bold text-lg uppercase tracking-wider">Signature Grill</h3>
               <p className="text-white/60 text-sm leading-relaxed">Our secret spice blend and traditional open-fire charcoal grilling technique delivers an unforgettable smoky flavor.</p>
            </div>
            <div className="text-center space-y-4">
               <div className="w-16 h-16 mx-auto bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500">
                  <Clock className="w-8 h-8" />
               </div>
               <h3 className="text-white font-bold text-lg uppercase tracking-wider">Fast Service</h3>
               <p className="text-white/60 text-sm leading-relaxed">Experience elevated dining without the long wait. Perfect for a quick premium lunch or relaxed dinner.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes Preview */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-sm font-semibold tracking-[0.2em] uppercase text-amber-500 mb-2">Signatures</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Most Ordered.</h3>
            </div>
            <Link href="/menu" className="hidden md:flex items-center text-sm font-bold uppercase tracking-wider text-white hover:text-amber-500 transition-colors">
                Full Menu <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Dish 1 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-sm aspect-[4/5] mb-6">
                <img src="https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=2670&auto=format&fit=crop" alt="Premium Whole Tilapia" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                <div className="absolute top-4 right-4 bg-amber-500 text-[#0a0a0a] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">Best Seller</div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">Deep Fried Whole Tilapia</h4>
                      <p className="text-sm text-white/60">Served with Ugali & Kachumbari</p>
                    </div>
                    <span className="text-amber-500 font-bold bg-[#0a0a0a]/50 backdrop-blur-sm px-3 py-1 rounded-sm">KES 1,200</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Dish 2 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-sm aspect-[4/5] mb-6">
                <img src="https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=2670&auto=format&fit=crop" alt="Spicy Grilled Fish" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md text-white border border-white/20 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">Chef's Pick</div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">Signature Grilled Tilapia</h4>
                      <p className="text-sm text-white/60">Smoky, spicy, unmatched.</p>
                    </div>
                    <span className="text-amber-500 font-bold bg-[#0a0a0a]/50 backdrop-blur-sm px-3 py-1 rounded-sm">KES 1,500</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dish 3 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-sm aspect-[4/5] mb-6">
                <img src="https://images.unsplash.com/photo-1544025162-81111420d4d7?q=80&w=2670&auto=format&fit=crop" alt="Premium Cuts" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">Fish Fingers & Chips</h4>
                      <p className="text-sm text-white/60">For the quick indulgence</p>
                    </div>
                    <span className="text-amber-500 font-bold bg-[#0a0a0a]/50 backdrop-blur-sm px-3 py-1 rounded-sm">KES 800</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/menu" className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-amber-500 hover:text-amber-400 transition-colors border border-amber-500/30 px-6 py-3 rounded-sm">
                View All Menu <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-amber-600">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-multiply" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0a0a0a] tracking-tight mb-6">
            Ready to taste the best fish in Kakamega?
          </h2>
          <p className="text-[#0a0a0a]/80 text-lg mb-10 max-w-2xl mx-auto">
             Whether you're dining in with family or ordering a quick takeaway, we guarantee an elevated local experience.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/menu" className="w-full sm:w-auto px-8 py-4 bg-[#0a0a0a] text-white font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-black transition-colors">
                Order Delivery
            </Link>
            <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 bg-green-600 text-white font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-green-700 transition-colors flex items-center justify-center">
              Order via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
