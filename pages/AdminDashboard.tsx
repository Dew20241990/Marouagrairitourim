
import React, { useState } from 'react';
import { 
  Users, 
  Briefcase, 
  TrendingUp, 
  Clock, 
  ChevronRight, 
  Plus,
  Search,
  LayoutDashboard,
  Calendar,
  MessageSquare,
  FileCheck,
  CreditCard,
  Globe,
  Settings
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: 'Jan', value: 4000, bookings: 45 },
  { name: 'Feb', value: 3000, bookings: 32 },
  { name: 'Mar', value: 6000, bookings: 68 },
  { name: 'Apr', value: 8000, bookings: 94 },
  { name: 'May', value: 5000, bookings: 55 },
  { name: 'Jun', value: 9000, bookings: 120 },
];

const pieData = [
  { name: 'Umrah', value: 400 },
  { name: 'International', value: 300 },
  { name: 'Visa Services', value: 300 },
];
const COLORS = ['#1e3a8a', '#2563eb', '#60a5fa'];

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon className="text-white" size={24} />
      </div>
      <span className={`text-xs font-bold px-2 py-1 rounded-full ${change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
        {change}
      </span>
    </div>
    <h3 className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-1">{title}</h3>
    <p className="text-2xl font-bold text-blue-950">{value}</p>
  </div>
);

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Strategic Sidebar */}
      <aside className="w-24 bg-blue-950 flex flex-col items-center py-8 space-y-10 border-r border-blue-900/50">
         <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-950 font-bold text-2xl shadow-lg">F</div>
         <nav className="flex flex-col space-y-6">
           {[
             { id: 'overview', icon: LayoutDashboard },
             { id: 'clients', icon: Users },
             { id: 'visas', icon: FileCheck },
             { id: 'payments', icon: CreditCard },
             { id: 'marketing', icon: Globe },
             { id: 'settings', icon: Settings },
           ].map((tab) => (
             <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`p-4 rounded-2xl transition-all ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg' : 'text-blue-300 hover:bg-white/5'}`}
             >
               <tab.icon size={24} />
             </button>
           ))}
         </nav>
      </aside>

      {/* Main Engine Room */}
      <main className="flex-1 p-10 space-y-10 overflow-y-auto">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-blue-950 capitalize">{activeTab} Analytics</h1>
            <p className="text-gray-500 font-medium">Mrs. Marwa Grairi's Operational Intelligence.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 flex items-center gap-3 shadow-sm">
              <Calendar size={18} className="text-blue-900" />
              <span className="text-sm font-bold text-blue-950">Q4 2024</span>
            </div>
            <button className="bg-blue-900 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold shadow-lg hover:bg-blue-800 transition-all">
              <Plus size={20} /> Create Module
            </button>
          </div>
        </header>

        {/* Core Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard title="Total Revenue (ARR)" value="$1.2M" change="+24.2%" icon={TrendingUp} color="bg-blue-600" />
          <StatCard title="Visa Throughput" value="840" change="+15%" icon={FileCheck} color="bg-purple-600" />
          <StatCard title="Client Retention" value="94%" change="+2%" icon={Users} color="bg-emerald-600" />
          <StatCard title="Open Requests" value="124" change="-12%" icon={MessageSquare} color="bg-orange-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Revenue Intelligence */}
          <div className="lg:col-span-8 bg-white p-10 rounded-[3rem] shadow-sm border border-gray-50">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-xl font-bold text-blue-950">Financial Growth Engine</h2>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-blue-50 text-blue-900 rounded-lg text-xs font-bold">Revenue</button>
                <button className="px-4 py-2 bg-gray-50 text-gray-400 rounded-lg text-xs font-bold">Bookings</button>
              </div>
            </div>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={15} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#1e40af" strokeWidth={4} fillOpacity={1} fill="url(#colorVal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Product Mix */}
          <div className="lg:col-span-4 bg-white p-10 rounded-[3rem] shadow-sm border border-gray-50">
             <h2 className="text-xl font-bold text-blue-950 mb-10">Product Velocity</h2>
             <div className="h-[250px] relative">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={pieData}
                     cx="50%"
                     cy="50%"
                     innerRadius={70}
                     outerRadius={100}
                     paddingAngle={5}
                     dataKey="value"
                   >
                     {pieData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                   <Tooltip />
                 </PieChart>
               </ResponsiveContainer>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                 <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">Total Mix</p>
                 <p className="text-2xl font-bold text-blue-900">100%</p>
               </div>
             </div>
             <div className="mt-8 space-y-4">
               {pieData.map((item, idx) => (
                 <div key={item.name} className="flex justify-between items-center">
                   <div className="flex items-center gap-3">
                     <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                     <span className="text-sm font-medium text-gray-600">{item.name}</span>
                   </div>
                   <span className="text-sm font-bold text-blue-950">{item.value}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Live Case Management */}
        <div className="bg-white rounded-[3rem] shadow-sm border border-gray-50 overflow-hidden">
          <div className="p-10 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-blue-950">Active Visa Dossiers</h2>
            <button className="text-blue-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Launch Case Manager <ChevronRight size={18} />
            </button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-400 text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="px-10 py-5">Case Identifier</th>
                <th className="px-6 py-5">Target Country</th>
                <th className="px-6 py-5">Stage</th>
                <th className="px-6 py-5">Assigned Agent</th>
                <th className="px-10 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { id: 'FRJ-9920', country: 'United Kingdom', stage: 'Review', agent: 'S. Amine', status: 'pending' },
                { id: 'FRJ-8812', country: 'Spain (Schengen)', stage: 'Submitted', agent: 'L. Maya', status: 'success' },
                { id: 'FRJ-7711', country: 'United States', stage: 'Document Upload', agent: 'M. Karim', status: 'warning' },
                { id: 'FRJ-6650', country: 'Saudi Arabia', stage: 'Approved', agent: 'H. Zahra', status: 'success' },
              ].map((row) => (
                <tr key={row.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="px-10 py-6 font-bold text-blue-950">{row.id}</td>
                  <td className="px-6 py-6 text-gray-500 font-medium">{row.country}</td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      row.status === 'success' ? 'bg-emerald-100 text-emerald-600' : 
                      row.status === 'warning' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {row.stage}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-sm text-gray-600">{row.agent}</td>
                  <td className="px-10 py-6 text-right">
                    <button className="p-2 text-gray-400 hover:text-blue-900 transition-colors">
                      <Settings size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
