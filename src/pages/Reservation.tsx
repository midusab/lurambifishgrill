import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Users, MessageSquare } from 'lucide-react';

export function Reservation() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1544025162-81111420d4d7?q=80&w=2670&auto=format&fit=crop')] bg-cover opacity-[0.03] pointer-events-none mix-blend-luminosity" />
      <div className="absolute -left-1/4 top-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">Reserve a Table</h1>
          <p className="text-white/60 max-w-xl mx-auto">Experience the finest dining in Kakamega. Book your table in advance to secure your spot by the fire.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0a0a0a] border border-white/10 rounded-sm p-8 md:p-12 shadow-2xl relative"
        >
          {success ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Reservation Confirmed</h3>
              <p className="text-white/60 mb-8">We've received your booking and look forward to hosting you.</p>
              <button 
                onClick={() => setSuccess(false)}
                className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white uppercase tracking-widest text-xs font-bold rounded-sm transition-colors"
              >
                Make Another Booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-semibold block">Full Name</label>
                  <input required type="text" className="w-full bg-transparent border-b border-white/20 focus:border-amber-500 py-3 text-white focus:outline-none transition-colors" placeholder="John Doe" />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-semibold block">Phone Number</label>
                  <input required 
                    type="tel" 
                    pattern="^(\+254|0)\s?[0-9]{3}\s?[0-9]{3}\s?[0-9]{3}$"
                    title="Please enter a valid Kenyan phone number (e.g. +254 7XX XXX XXX or 07XX XXX XXX)"
                    className="w-full bg-transparent border-b border-white/20 focus:border-amber-500 py-3 text-white focus:outline-none transition-colors" 
                    placeholder="+254 7XX XXX XXX" 
                  />
                </div>

                {/* Date */}
                <div className="space-y-2 relative">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-semibold block">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-0 top-3.5 w-5 h-5 text-white/40" />
                    <input required 
                      type="date" 
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-transparent border-b border-white/20 focus:border-amber-500 py-3 pl-8 text-white focus:outline-none transition-colors appearance-none [&::-webkit-calendar-picker-indicator]:invert-[1] [&::-webkit-calendar-picker-indicator]:opacity-50" 
                    />
                  </div>
                </div>

                {/* Time */}
                <div className="space-y-2 relative">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-semibold block">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-0 top-3.5 w-5 h-5 text-white/40" />
                    <input required type="time" className="w-full bg-transparent border-b border-white/20 focus:border-amber-500 py-3 pl-8 text-white focus:outline-none transition-colors appearance-none [&::-webkit-calendar-picker-indicator]:invert-[1] [&::-webkit-calendar-picker-indicator]:opacity-50" />
                  </div>
                </div>

                {/* Guests */}
                <div className="space-y-2 relative md:col-span-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-semibold block">Number of Guests</label>
                  <div className="relative">
                    <Users className="absolute left-0 top-3.5 w-5 h-5 text-white/40" />
                    <select required className="w-full bg-[#0a0a0a] border-b border-white/20 focus:border-amber-500 py-3 pl-8 text-white focus:outline-none transition-colors appearance-none">
                      {[1,2,3,4,5,6,7,8,"9+"].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-2 md:col-span-2 relative">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-semibold block">Special Requests (Optional)</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-0 top-3.5 w-5 h-5 text-white/40" />
                    <textarea rows={3} className="w-full bg-transparent border-b border-white/20 focus:border-amber-500 py-3 pl-8 text-white focus:outline-none transition-colors resize-none" placeholder="Allergies, occasion, seating preference..." />
                  </div>
                </div>

              </div>

              <div className="pt-6">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-[#0a0a0a] py-4 rounded-sm font-bold tracking-widest uppercase transition-all flex items-center justify-center disabled:opacity-70"
                >
                  {loading ? 'Confirming...' : 'Confirm Reservation'}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
