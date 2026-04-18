import React, { useState } from 'react';
import { 
  Settings, Users, ShoppingBag, TrendingUp, Grid, Edit3, 
  LayoutDashboard, CalendarCheck, FileText, CheckCircle, 
  Clock, XCircle, Search, Save, BarChart3
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { cn } from '../lib/utils';
import { storage } from '../lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// --- MOCK DATA ---
const INITIAL_ORDERS = [
  { id: 'ORD-4092', customer: 'John Doe', phone: '+254 712 345 678', type: 'Delivery', items: '2x Premium Grilled Tilapia, 1x Passion Juice', total: 3250, status: 'Pending', time: '10 mins ago' },
  { id: 'ORD-4091', customer: 'Jane Smith', phone: '+254 722 000 111', type: 'Pickup', items: '1x Deep Fried Whole Tilapia', total: 1200, status: 'Preparing', time: '32 mins ago' },
  { id: 'ORD-4090', customer: 'Mike Johnson', phone: '+254 733 444 555', type: 'Dine-In', items: 'Fish Fingers & Chips', total: 800, status: 'Completed', time: '2 hours ago' },
];

const INITIAL_BOOKINGS = [
  { id: 'BK-102', name: 'Alice Kamau', phone: '+254 722 123 456', date: '2026-04-18', time: '19:00', guests: 4, requests: 'Window seat if possible', status: 'Confirmed' },
  { id: 'BK-103', name: 'Brian Ochieng', phone: '+254 733 987 654', date: '2026-04-19', time: '13:00', guests: 2, requests: 'None', status: 'Pending' },
  { id: 'BK-104', name: 'Sarah Wanjiku', phone: '+254 711 222 333', date: '2026-04-18', time: '20:30', guests: 6, requests: 'Birthday celebration', status: 'Seated' },
];

const INITIAL_MENU = [
  { id: 1, name: 'Premium Grilled Tilapia', category: 'Grilled Fish', price: 1500, status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=2670&auto=format&fit=crop' },
  { id: 2, name: 'Deep Fried Whole Tilapia', category: 'Fried Fish', price: 1200, status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=2670&auto=format&fit=crop' },
  { id: 3, name: 'Grill Combo (Serves 2)', category: 'Combos', price: 2800, status: 'Available', imageUrl: '' },
  { id: 4, name: 'Fresh Passion Juice', category: 'Drinks', price: 250, status: 'Out of Stock', imageUrl: '' },
];

const INITIAL_CONTENT = {
  heroTitle: 'Taste the Fire of Lurambi.',
  heroSubtitle: 'Premium fresh fish, locally sourced. Grilled to perfection with our signature spices. An unmatched dining experience.',
  aboutText: 'Premium grilled fish, local flavors, and real satisfaction. The finest taste of Kakamega, served with warmth and elegance.',
  contactEmail: 'hello@lurambifishgrill.co.ke',
  contactPhone: '+254 700 000 000',
};

const WEEKLY_REVENUE = [
  { name: 'Mon', revenue: 45000 },
  { name: 'Tue', revenue: 52000 },
  { name: 'Wed', revenue: 48000 },
  { name: 'Thu', revenue: 61000 },
  { name: 'Fri', revenue: 85000 },
  { name: 'Sat', revenue: 110000 },
  { name: 'Sun', revenue: 95000 },
];

const ORDER_DISTRIBUTION = [
  { name: 'Dine-In', value: 45 },
  { name: 'Takeaway', value: 30 },
  { name: 'Delivery', value: 25 },
];
const CHART_COLORS = ['#f59e0b', '#3b82f6', '#10b981'];

const TOP_ITEMS = [
  { name: 'Grilled Tilapia', sales: 120 },
  { name: 'Fried Tilapia', sales: 98 },
  { name: 'Fish Fingers', sales: 85 },
  { name: 'Passion Juice', sales: 150 },
];

export function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState(false);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics' | 'orders' | 'bookings' | 'content'>('dashboard');
  
  // State for interactivity
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [menuItems, setMenuItems] = useState(INITIAL_MENU);
  const [siteContent, setSiteContent] = useState(INITIAL_CONTENT);
  const [uploadingId, setUploadingId] = useState<number | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '123@grill') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
      setPassword('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-sm p-8 relative z-10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 mx-auto bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center rounded-sm rotate-45 mb-6 shadow-lg shadow-amber-500/20">
              <span className="text-[#0a0a0a] font-bold text-2xl -rotate-45">L</span>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Owner Login</h1>
            <p className="text-white/50 text-sm">Access the secure admin portal.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-widest text-white/50 font-semibold block mb-2">Admin Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                className={cn(
                  "w-full bg-transparent border-b py-3 text-white focus:outline-none transition-colors",
                  authError ? "border-red-500 focus:border-red-500" : "border-white/20 focus:border-amber-500"
                )}
                placeholder="Enter password..."
              />
              {authError && (
                <p className="text-red-500 text-xs mt-2 animate-in slide-in-from-top-1">
                  Incorrect password. (Hint for demo: 123@grill)
                </p>
              )}
            </div>
            <button 
              type="submit" 
              className="w-full bg-amber-500 text-[#0a0a0a] py-3 uppercase tracking-widest text-sm font-bold rounded-sm hover:bg-amber-400 transition-colors"
            >
              Sign In
            </button>
            <p className="text-center text-xs text-white/30 pt-4">
              Demo Version - All changes are saved locally to session.
            </p>
          </form>
        </div>
      </div>
    );
  }

  // Status Handlers
  const updateOrderStatus = (id: string, newStatus: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const updateBookingStatus = (id: string, newStatus: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  const toggleMenuStatus = (id: number) => {
    setMenuItems(menuItems.map(m => {
      if (m.id === id) {
        return { ...m, status: m.status === 'Available' ? 'Out of Stock' : 'Available' };
      }
      return m;
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, id: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingId(id);
    try {
      const storageRef = ref(storage, `menu/${id}_${Date.now()}_${file.name}`);
      const uploadTask = await uploadBytes(storageRef, file);
      const url = await getDownloadURL(uploadTask.ref);
      
      setMenuItems(menuItems.map(m => m.id === id ? { ...m, imageUrl: url } : m));
    } catch (error) {
      console.error("Upload failed", error);
      alert("Image upload failed. Please ensure Firebase storage rules allow uploads.");
    } finally {
      setUploadingId(null);
    }
  };

  const TABS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'bookings', label: 'Table Bookings', icon: CalendarCheck },
    { id: 'content', label: 'Website Content', icon: FileText },
  ] as const;

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6 border-b border-white/10 pb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Owner Dashboard</h1>
            <p className="text-white/50 text-sm">Manage Lurambi Fish Grill orders, table bookings, and website content.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm bg-green-500/10 px-3 py-1.5 rounded-sm border border-green-500/20">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-green-500 font-semibold tracking-wide hidden sm:block">System Online</span>
            </div>
            <button 
              onClick={() => setIsAuthenticated(false)}
              className="bg-white/5 hover:bg-white/10 text-white/70 hover:text-white px-4 py-2 rounded-sm border border-white/10 transition-colors text-xs font-bold uppercase tracking-widest"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto space-x-2 mb-8 hide-scrollbar border-b border-white/5 pb-px">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center space-x-2 px-6 py-4 border-b-2 text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap",
                activeTab === tab.id 
                  ? "border-amber-500 text-amber-500" 
                  : "border-transparent text-white/50 hover:text-white"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB CONTENTS */}

        {/* ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Revenue Chart */}
              <div className="bg-[#0a0a0a] border border-white/5 rounded-sm p-6 lg:col-span-2">
                <h3 className="font-bold tracking-wider uppercase text-sm mb-6 text-white/80">Weekly Revenue (KES)</h3>
                <div className="h-72 w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={WEEKLY_REVENUE} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="name" stroke="#ffffff50" tickLine={false} axisLine={false} />
                      <YAxis stroke="#ffffff50" tickLine={false} axisLine={false} tickFormatter={(val) => `K${val/1000}`} />
                      <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#ffffff20', color: '#fff', borderRadius: '4px' }} itemStyle={{ color: '#f59e0b' }} cursor={{ stroke: '#ffffff20', strokeWidth: 1 }} />
                      <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Order Distribution */}
              <div className="bg-[#0a0a0a] border border-white/5 rounded-sm p-6">
                <h3 className="font-bold tracking-wider uppercase text-sm mb-6 text-white/80">Order Channels</h3>
                <div className="h-48 w-full mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={ORDER_DISTRIBUTION}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {ORDER_DISTRIBUTION.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#ffffff20', color: '#fff', borderRadius: '4px' }} itemStyle={{ color: '#fff' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-3 px-4">
                  {ORDER_DISTRIBUTION.map((entry, index) => (
                    <div key={entry.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHART_COLORS[index] }} />
                        <span className="text-white/70">{entry.name}</span>
                      </div>
                      <span className="font-bold text-white">{entry.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Menu Items */}
              <div className="bg-[#0a0a0a] border border-white/5 rounded-sm p-6 lg:col-span-3">
                <h3 className="font-bold tracking-wider uppercase text-sm mb-6 text-white/80">Top Selling Items (This Week)</h3>
                <div className="h-64 w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={TOP_ITEMS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="name" stroke="#ffffff50" tickLine={false} axisLine={false} />
                      <YAxis stroke="#ffffff50" tickLine={false} axisLine={false} />
                      <Tooltip cursor={{ fill: '#ffffff05' }} contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#ffffff20', color: '#fff', borderRadius: '4px' }} itemStyle={{ color: '#f59e0b' }} />
                      <Bar dataKey="sales" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={50} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 1. DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Today\'s Orders', value: orders.length.toString(), trend: '+12%', icon: ShoppingBag },
                { label: 'Revenue (KES)', value: '68,500', trend: '+5.4%', icon: TrendingUp },
                { label: 'Active Bookings', value: bookings.length.toString(), icon: Users },
                { label: 'Menu Items', value: menuItems.length.toString(), icon: Grid },
              ].map((stat, i) => (
                <div key={i} className="bg-[#0a0a0a] border border-white/5 p-6 rounded-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-amber-500" />
                    </div>
                    {stat.trend && (
                      <span className="text-green-500 text-xs font-bold bg-green-500/10 px-2 py-1 rounded-sm">{stat.trend}</span>
                    )}
                  </div>
                  <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                  <p className="text-xs uppercase tracking-widest text-white/50">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Quick Activity View */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-[#0a0a0a] border border-white/5 rounded-sm p-6">
                <h3 className="font-bold tracking-wider uppercase text-sm mb-6 flex justify-between items-center">
                  <span>Pending Orders</span>
                  <button onClick={() => setActiveTab('orders')} className="text-xs text-amber-500 hover:underline">View All</button>
                </h3>
                <div className="space-y-4">
                  {orders.filter(o => o.status === 'Pending').length === 0 ? (
                     <p className="text-white/40 text-sm">No pending orders.</p>
                  ) : (
                    orders.filter(o => o.status === 'Pending').map(order => (
                      <div key={order.id} className="flex justify-between items-center p-4 bg-white/5 rounded-sm border border-white/5">
                        <div>
                          <p className="font-bold">{order.id} <span className="text-white/50 text-xs font-normal ml-2">{order.time}</span></p>
                          <p className="text-sm text-white/70">{order.customer}</p>
                        </div>
                        <button onClick={() => updateOrderStatus(order.id, 'Preparing')} className="bg-amber-500 text-black px-4 py-1.5 text-xs font-bold uppercase rounded-sm hover:bg-amber-400">
                          Accept
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="bg-[#0a0a0a] border border-white/5 rounded-sm p-6">
                <h3 className="font-bold tracking-wider uppercase text-sm mb-6 flex justify-between items-center">
                  <span>Today's Bookings</span>
                  <button onClick={() => setActiveTab('bookings')} className="text-xs text-amber-500 hover:underline">View All</button>
                </h3>
                <div className="space-y-4">
                  {bookings.filter(b => b.status === 'Confirmed' || b.status === 'Pending').map(booking => (
                    <div key={booking.id} className="flex justify-between items-center p-4 bg-white/5 rounded-sm border border-white/5">
                      <div>
                        <p className="font-bold">{booking.time} <span className="text-white/50 text-xs font-normal ml-2">{booking.guests} Guests</span></p>
                        <p className="text-sm text-white/70">{booking.name}</p>
                      </div>
                      <span className={cn(
                        "text-xs px-2 py-1 rounded-sm border",
                        booking.status === 'Confirmed' ? 'border-blue-500/30 text-blue-400 bg-blue-500/10' : 'border-amber-500/30 text-amber-400 bg-amber-500/10'
                      )}>
                        {booking.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#0a0a0a] border border-white/5 rounded-sm overflow-hidden">
              <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                <h3 className="font-bold tracking-wider uppercase text-sm">All Orders</h3>
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-white/40 absolute left-3 top-3" />
                  <input type="text" placeholder="Search orders..." className="w-full bg-[#050505] border border-white/10 rounded-sm py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-white/40 uppercase bg-white/[0.02] border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 font-semibold tracking-wider">Order</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Customer</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Items</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Total</th>
                      <th className="px-6 py-4 font-semibold tracking-wider text-right">Status Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-white">{order.id}</p>
                          <p className="text-xs text-white/50">{order.type} • {order.time}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-white">{order.customer}</p>
                          <p className="text-xs text-white/50">{order.phone}</p>
                        </td>
                        <td className="px-6 py-4 text-white/60 max-w-xs truncate">{order.items}</td>
                        <td className="px-6 py-4 text-amber-500 font-bold whitespace-nowrap">KES {order.total}</td>
                        <td className="px-6 py-4 text-right">
                          <select 
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className={cn(
                              "text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-sm border appearance-none cursor-pointer focus:outline-none text-center",
                              order.status === 'Pending' && "bg-amber-500/10 text-amber-500 border-amber-500/30",
                              order.status === 'Preparing' && "bg-blue-500/10 text-blue-400 border-blue-500/30",
                              order.status === 'Completed' && "bg-green-500/10 text-green-500 border-green-500/30"
                            )}>
                            <option value="Pending" className="bg-[#0a0a0a] text-white">Pending</option>
                            <option value="Preparing" className="bg-[#0a0a0a] text-white">Preparing</option>
                            <option value="Completed" className="bg-[#0a0a0a] text-white">Completed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. BOOKINGS MANAGEMENT */}
        {activeTab === 'bookings' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#0a0a0a] border border-white/5 rounded-sm overflow-hidden">
              <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                <h3 className="font-bold tracking-wider uppercase text-sm">Table Reservations</h3>
                <div className="flex gap-2">
                  <input type="date" className="bg-[#050505] border border-white/10 rounded-sm py-2 px-4 text-sm focus:outline-none focus:border-amber-500 invert-[1] opacity-60" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-white/40 uppercase bg-white/[0.02] border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 font-semibold tracking-wider">Date & Time</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Guest</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Pax</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Notes</th>
                      <th className="px-6 py-4 font-semibold tracking-wider text-right">Status Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-white whitespace-nowrap">{booking.date}</p>
                          <p className="text-amber-500 font-bold">{booking.time}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-white">{booking.name}</p>
                          <p className="text-xs text-white/50">{booking.phone}</p>
                        </td>
                        <td className="px-6 py-4 text-white/80">{booking.guests}</td>
                        <td className="px-6 py-4 text-white/50 italic text-xs max-w-[150px]">{booking.requests || '-'}</td>
                        <td className="px-6 py-4 text-right">
                           <select 
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                            className={cn(
                              "text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-sm border appearance-none cursor-pointer focus:outline-none text-center",
                              booking.status === 'Pending' && "bg-amber-500/10 text-amber-500 border-amber-500/30",
                              booking.status === 'Confirmed' && "bg-blue-500/10 text-blue-400 border-blue-500/30",
                              booking.status === 'Seated' && "bg-purple-500/10 text-purple-400 border-purple-500/30",
                              booking.status === 'Completed' && "bg-white/5 text-white/50 border-white/10"
                            )}>
                            <option value="Pending" className="bg-[#0a0a0a] text-white">Pending</option>
                            <option value="Confirmed" className="bg-[#0a0a0a] text-white">Confirmed</option>
                            <option value="Seated" className="bg-[#0a0a0a] text-white">Seated</option>
                            <option value="Completed" className="bg-[#0a0a0a] text-white">Completed Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 4. WEBSITE CONTENT & MENU */}
        {activeTab === 'content' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Website Copy Settings */}
            <div className="bg-[#0a0a0a] border border-white/5 rounded-sm p-6 md:p-8">
              <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <h3 className="font-bold tracking-wider uppercase text-sm">Homepage Settings</h3>
                <button className="flex items-center text-xs font-bold uppercase tracking-widest bg-amber-500 text-black px-4 py-2 rounded-sm hover:bg-amber-400 transition-colors">
                  <Save className="w-3 h-3 mr-2" /> Save Content
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <div>
                      <label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Hero Headline</label>
                      <input 
                        type="text" 
                        value={siteContent.heroTitle}
                        onChange={(e) => setSiteContent({...siteContent, heroTitle: e.target.value})}
                        className="w-full bg-[#050505] border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Hero Subtitle</label>
                      <textarea 
                        rows={3}
                        value={siteContent.heroSubtitle}
                        onChange={(e) => setSiteContent({...siteContent, heroSubtitle: e.target.value})}
                        className="w-full bg-[#050505] border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors rounded-sm resize-none"
                      />
                    </div>
                 </div>

                 <div className="space-y-4">
                    <div>
                      <label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Contact Phone Number</label>
                      <input 
                        type="text" 
                        value={siteContent.contactPhone}
                        onChange={(e) => setSiteContent({...siteContent, contactPhone: e.target.value})}
                        className="w-full bg-[#050505] border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors rounded-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-widest text-white/50 mb-2 block">Contact Email</label>
                      <input 
                        type="email" 
                        value={siteContent.contactEmail}
                        onChange={(e) => setSiteContent({...siteContent, contactEmail: e.target.value})}
                        className="w-full bg-[#050505] border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors rounded-sm"
                      />
                    </div>
                 </div>
              </div>
            </div>

            {/* Menu Item Management */}
            <div className="bg-[#0a0a0a] border border-white/5 rounded-sm overflow-hidden">
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-bold tracking-wider uppercase text-sm">Menu Catalog</h3>
                <button className="text-xs text-amber-500 font-bold uppercase tracking-widest border border-amber-500/30 px-4 py-2 hover:bg-amber-500/10 rounded-sm transition-colors">
                  + Add Item
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-white/40 uppercase bg-white/[0.02] border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 font-semibold tracking-wider w-16">Image</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Item Name</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Category</th>
                      <th className="px-6 py-4 font-semibold tracking-wider">Price (KES)</th>
                      <th className="px-6 py-4 font-semibold tracking-wider text-right">Availability</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {menuItems.map((item) => (
                      <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-2">
                             {item.imageUrl ? (
                               <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded-sm border border-white/10" referrerPolicy="no-referrer" />
                             ) : (
                               <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-sm border border-white/10 text-[10px] text-white/30 text-center leading-tight p-1">No Image</div>
                             )}
                             <label className="cursor-pointer text-[10px] tracking-widest uppercase text-amber-500 hover:text-amber-400 text-center truncate w-12">
                               {uploadingId === item.id ? '...' : 'Upload'}
                               <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, item.id)} disabled={uploadingId === item.id} />
                             </label>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-white">{item.name}</td>
                        <td className="px-6 py-4 text-white/60">{item.category}</td>
                        <td className="px-6 py-4 text-white">
                          <input 
                            type="number" 
                            defaultValue={item.price}
                            className="bg-transparent border-b border-transparent focus:border-amber-500 w-24 px-1 py-1 text-amber-500 font-bold focus:outline-none"
                          />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => toggleMenuStatus(item.id)}
                            className={cn(
                              "text-xs px-3 py-1.5 rounded-sm font-bold uppercase tracking-widest transition-colors w-32 border inline-block text-center",
                              item.status === 'Available' 
                                ? "bg-green-500/10 text-green-500 border-green-500/30 hover:bg-green-500/20" 
                                : "bg-red-500/10 text-red-500 border-red-500/30 hover:bg-red-500/20"
                            )}>
                            {item.status}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
