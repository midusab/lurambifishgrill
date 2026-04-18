import React from 'react';
import { Link } from 'wouter';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10 text-white/70 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center rounded-sm rotate-45">
                <span className="text-[#0a0a0a] font-bold text-lg -rotate-45">L</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-none tracking-wider uppercase">Lurambi</span>
                <span className="text-amber-500 text-[10px] uppercase tracking-[0.2em] font-medium leading-none mt-1">Fish Grill</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Premium grilled fish, local flavors, and real satisfaction. The finest taste of Kakamega, served with warmth and elegance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-[#0a0a0a] transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-[#0a0a0a] transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 hover:text-[#0a0a0a] transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase mb-6 text-sm">Experience</h4>
            <ul className="space-y-4">
              <li><Link href="/menu" className="text-sm hover:text-amber-500 transition-colors">Our Menu</Link></li>
              <li><Link href="/reservation" className="text-sm hover:text-amber-500 transition-colors">Book a Table</Link></li>
              <li><Link href="/about" className="text-sm hover:text-amber-500 transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-amber-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase mb-6 text-sm">Locate Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-sm">Kakamega - Webuye Rd,<br />Lurambi Area, Kenya</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-sm">+254 700 000 000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="text-sm">hello@lurambifishgrill.co.ke</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase mb-6 text-sm">Opening Hours</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="text-sm space-y-2">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Mon - Thu</span>
                    <span className="text-white">10:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span>Fri - Sat</span>
                    <span className="text-white">10:00 AM - 11:30 PM</span>
                  </div>
                  <div className="flex justify-between pb-2">
                    <span>Sunday</span>
                    <span className="text-white">11:00 AM - 9:00 PM</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">&copy; {new Date().getFullYear()} Lurambi Fish Grill. All rights reserved.</p>
          <div className="flex space-x-6 text-xs text-white/40">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a>
            <Link href="/admin" className="hover:text-amber-500 transition-colors">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
