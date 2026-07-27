import React, { useEffect, useState } from 'react';
import { 
  Users, Activity, Building, TrendingUp, AlertCircle, 
  Calendar, CreditCard, Stethoscope, BedDouble
} from 'lucide-react';
import { MetricCard } from '../components/ui/MetricCard';
import { exportToPDF, exportToExcel } from '../lib/exportUtils';
import api from '../api/axiosConfig';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';

const revenueData = [
  { name: 'Jan', revenue: 400000, expenses: 240000 },
  { name: 'Feb', revenue: 300000, expenses: 139800 },
  { name: 'Mar', revenue: 500000, expenses: 380000 },
  { name: 'Apr', revenue: 478000, expenses: 390800 },
  { name: 'May', revenue: 589000, expenses: 480000 },
  { name: 'Jun', revenue: 439000, expenses: 380000 },
  { name: 'Jul', revenue: 649000, expenses: 430000 },
];

const AdminDashboard = () => {
  const [predictions, setPredictions] = useState({ stockAlerts: [], surgePredictions: [] });

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const response = await api.get('/ai/predictions/hospital');
        setPredictions(response.data);
      } catch (err) {
        console.error("Failed to fetch AI predictions", err);
      }
    };
    fetchPredictions();
  }, []);

  const handleExportPDF = () => {
    exportToPDF(
      'Hospital Financial Report',
      ['Month', 'Revenue ($)', 'Expenses ($)'],
      revenueData.map(d => [d.name, d.revenue.toString(), d.expenses.toString()]),
      'hospital_financial_report'
    );
  };

  const handleExportExcel = () => {
    exportToExcel(revenueData, 'hospital_financial_data');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Section */}
      <div className="glass-panel p-8 flex flex-col md:flex-row justify-between items-start md:items-center bg-white/80 border-l-4 border-l-purple-500 shadow-sm rounded-2xl gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-800 mb-2 tracking-tight">Hospital Command Center</h2>
          <p className="text-gray-600 font-medium text-lg">Enterprise overview, financial metrics, and resource utilization.</p>
          
          <div className="flex gap-3 mt-4">
            <button onClick={handleExportPDF} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-bold hover:bg-blue-100 transition border border-blue-200">
              Export PDF
            </button>
            <button onClick={handleExportExcel} className="px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-bold hover:bg-green-100 transition border border-green-200">
              Export Excel
            </button>
          </div>
        </div>
        <div className="text-right flex flex-col items-end">
          <p className="text-sm font-bold text-green-600 uppercase tracking-widest mb-1">System Status</p>
          <div className="px-4 py-2 bg-green-50 rounded-full border border-green-200">
            <p className="text-xl font-black text-green-700 flex items-center gap-2 justify-end m-0">
              <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
              All Systems Operational
            </p>
          </div>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Patients" 
          value="14,293" 
          trend="12% vs last month" 
          icon={Users} 
          colorClass="border-t-blue-500 text-blue-500"
        />
        <MetricCard 
          title="Monthly Revenue" 
          value="$2.4M" 
          trend="8% vs last month" 
          icon={TrendingUp} 
          colorClass="border-t-green-500 text-green-500"
        />
        <MetricCard 
          title="ICU Occupancy" 
          value="45 / 50" 
          trend="Critical Capacity" 
          trendUp={false}
          icon={Activity} 
          colorClass="border-t-red-500 text-red-500"
        />
        <MetricCard 
          title="Available Doctors" 
          value="142" 
          subtitle="48 on active duty right now" 
          icon={Stethoscope} 
          colorClass="border-t-purple-500 text-purple-500"
        />
      </div>

      {/* Secondary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard title="Today's Appointments" value="842" icon={Calendar} colorClass="border-t-indigo-400 text-indigo-400" />
        <MetricCard title="Emergency Cases" value="28" icon={AlertCircle} colorClass="border-t-orange-500 text-orange-500" />
        <MetricCard title="Total Nurses" value="450" icon={Users} colorClass="border-t-cyan-500 text-cyan-500" />
        <MetricCard title="Bed Occupancy" value="82%" icon={BedDouble} colorClass="border-t-teal-500 text-teal-500" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 bg-white/80 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Financial Performance</h3>
            <select className="bg-gray-50 border border-gray-200 text-gray-700 rounded-lg px-3 py-1 text-sm outline-none">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} tickFormatter={(value) => `$${value/1000}k`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" name="Revenue" />
                <Area type="monotone" dataKey="expenses" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpenses)" name="Expenses" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-6 bg-white/80 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Department Traffic</h3>
            <button className="text-blue-600 text-sm font-semibold hover:underline">View All Report</button>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Cardio', patients: 400 },
                { name: 'Neuro', patients: 300 },
                { name: 'Ortho', patients: 550 },
                { name: 'Pedia', patients: 700 },
                { name: 'Onco', patients: 200 },
                { name: 'Derma', patients: 450 },
              ]} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}/>
                <Bar dataKey="patients" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Patients" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Actionable Insights & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel p-6 bg-white/80 rounded-2xl col-span-1 lg:col-span-2">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Activity className="text-blue-600 w-5 h-5" />
            AI Hospital Insights
          </h3>
          <div className="space-y-4">
            {predictions.stockAlerts.map((alert, idx) => (
              <div key={`stock-${idx}`} className="p-4 bg-red-50 border border-red-100 rounded-xl flex gap-4">
                <div className="p-2 bg-red-100 rounded-lg h-fit">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-red-900">Medicine Stock Alert</h4>
                  <p className="text-red-700 text-sm mt-1">{alert}</p>
                </div>
              </div>
            ))}
            
            {predictions.surgePredictions.map((prediction, idx) => (
              <div key={`surge-${idx}`} className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-4">
                <div className="p-2 bg-blue-100 rounded-lg h-fit">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Surge Prediction</h4>
                  <p className="text-blue-700 text-sm mt-1">{prediction}</p>
                </div>
              </div>
            ))}
            
            {predictions.stockAlerts.length === 0 && predictions.surgePredictions.length === 0 && (
              <div className="text-gray-500 italic text-sm p-4 text-center">Loading AI analytics...</div>
            )}
          </div>
        </div>
        
        <div className="glass-panel p-6 bg-white/80 rounded-2xl">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <CreditCard className="text-purple-600 w-5 h-5" />
            Pending Actions
          </h3>
          <div className="space-y-3">
            {[
              { label: 'Pending Insurance Claims', count: 42, color: 'text-orange-600', bg: 'bg-orange-100' },
              { label: 'Unreviewed Lab Reports', count: 18, color: 'text-red-600', bg: 'bg-red-100' },
              { label: 'Staff Leave Requests', count: 7, color: 'text-blue-600', bg: 'bg-blue-100' },
              { label: 'Equipment Maintenance', count: 3, color: 'text-gray-600', bg: 'bg-gray-200' },
            ].map((action, i) => (
              <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-xl transition cursor-pointer border border-transparent hover:border-gray-100">
                <span className="font-medium text-gray-700">{action.label}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${action.bg} ${action.color}`}>
                  {action.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
