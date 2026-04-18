import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { cn } from '../lib/utils';

const MENU_CATEGORIES = ['All', 'Grilled Fish', 'Fried Fish', 'Combos', 'Drinks'];

const MENU_ITEMS = [
  { id: 1, name: 'Premium Grilled Tilapia', category: 'Grilled Fish', price: 1500, description: 'Freshly caught, marinated in our signature spices and slow-grilled.', image: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=600&h=600&fit=crop', badge: 'Chef\'s Pick' },
  { id: 2, name: 'Deep Fried Whole Tilapia', category: 'Fried Fish', price: 1200, description: 'Crispy on the outside, tender inside. A local favorite.', image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&h=600&fit=crop', badge: 'Best Seller' },
  { id: 3, name: 'Grill Combo (Serves 2)', category: 'Combos', price: 2800, description: 'One large grilled tilapia, double ugali, kachumbari, and greens.', image: 'https://images.unsplash.com/photo-1544025162-81111420d4d7?w=600&h=600&fit=crop' },
  { id: 4, name: 'Spicy Fish Fillet', category: 'Fried Fish', price: 1000, description: 'Boneless fish cuts deep fried and tossed in spicy sauce.', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&h=600&fit=crop' },
  { id: 5, name: 'Fresh Passion Juice', category: 'Drinks', price: 250, description: 'Cold pressed passion fruit juice. Perfect match for the grill.', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&h=600&fit=crop' },
  { id: 6, name: 'Local Sodas', category: 'Drinks', price: 150, description: 'Assorted cold sodas.', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&h=600&fit=crop' } // Reusing image for demo
];

export function Menu({ addToCart }: { addToCart: (item: any) => void }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">Our Menu</h1>
          <p className="text-white/60 max-w-2xl mx-auto">Explore Kakamega's finest selection of fresh fish, expertly prepared to your liking.</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Categories */}
          <div className="flex overflow-x-auto w-full md:w-auto pb-4 md:pb-0 hide-scrollbar space-x-2">
            {MENU_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide whitespace-nowrap transition-all border",
                  activeCategory === cat 
                    ? "bg-amber-500 text-[#0a0a0a] border-amber-500" 
                    : "bg-transparent text-white/70 border-white/10 hover:border-white/30 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="w-full md:w-64 relative">
            <input 
              type="text" 
              placeholder="Search menu..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm py-2.5 px-4 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0a0a0a] border border-white/5 rounded-sm overflow-hidden group flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img src={item.image} alt={item.name} className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500" />
                  {item.badge && (
                    <div className="absolute top-3 right-3 bg-amber-500 text-[#0a0a0a] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-lg">
                      {item.badge}
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white transition-colors group-hover:text-amber-500">{item.name}</h3>
                    <span className="text-amber-500 font-bold whitespace-nowrap ml-4">KES {item.price}</span>
                  </div>
                  <p className="text-white/50 text-sm mb-6 flex-grow leading-relaxed flex-1">{item.description}</p>
                  
                  <button 
                    onClick={() => addToCart(item)}
                    className="w-full mt-auto py-3 px-4 border border-white/10 hover:border-amber-500 hover:bg-amber-500 hover:text-[#0a0a0a] text-white transition-all font-bold tracking-widest text-[11px] uppercase rounded-sm flex items-center justify-center space-x-2"
                  >
                    <span>Add to Cart</span>
                    <ShoppingCart className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-white/50">
            No items found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
