import React, { useState } from 'react';
import { 
  Heart, Activity, Calendar, FileText, Pill, 
  ChevronRight, PhoneCall, ShieldCheck, Video
} from 'lucide-react';
import { MetricCard } from '../components/ui/MetricCard';
import { BookAppointmentModal } from '../components/ui/BookAppointmentModal';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const vitalsData = [
  { day: 'Mon', bpSys: 120, bpDia: 80, heartRate: 72 },
  { day: 'Tue', bpSys: 118, bpDia: 78, heartRate: 70 },
  { day: 'Wed', bpSys: 122, bpDia: 82, heartRate: 75 },
  { day: 'Thu', bpSys: 119, bpDia: 79, heartRate: 71 },
  { day: 'Fri', bpSys: 117, bpDia: 77, heartRate: 68 },
  { day: 'Sat', bpSys: 121, bpDia: 81, heartRate: 73 },
  { day: 'Sun', bpSys: 120, bpDia: 80, heartRate: 72 },
];

const PatientDashboard = () => {
  const navigate = useNavigate();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Section */}
      <div className="glass-panel p-8 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 right-32 w-32 h-32 bg-white opacity-10 rounded-full translate-y-1/2"></div>
        
        <div className="relative z-10 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-black mb-2 tracking-tight">Good Morning, John!</h2>
            <p className="text-blue-100 font-medium text-lg">Your health score is excellent today. Keep up the good work.</p>
          </div>
          <div className="hidden md:flex flex-col items-center justify-center bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="text-4xl font-black text-white">94</div>
            <div className="text-xs font-bold text-blue-200 uppercase tracking-widest mt-1">Health Score</div>
          </div>
        </div>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard title="Upcoming Appt" value="Oct 12" subtitle="Dr. Rakesh (Cardiology)" icon={Calendar} colorClass="border-t-blue-500 text-blue-500" trendUp={true} />
        <MetricCard title="Active Meds" value="3" subtitle="Next dose in 2h" icon={Pill} colorClass="border-t-purple-500 text-purple-500" />
        <MetricCard title="Latest BP" value="120/80" subtitle="Normal range" icon={Heart} colorClass="border-t-green-500 text-green-500" />
        <MetricCard title="Pending Labs" value="0" subtitle="All clear!" icon={FileText} colorClass="border-t-teal-500 text-teal-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vitals Graph */}
        <div className="glass-panel p-6 bg-white/80 rounded-2xl col-span-1 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Activity className="text-blue-600 w-5 h-5" />
              Vitals Tracker (7 Days)
            </h3>
            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Stable</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={vitalsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSys" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}/>
                <Area type="monotone" dataKey="bpSys" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSys)" name="Systolic BP" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions & AI Assistant */}
        <div className="space-y-6">
          <div className="glass-panel p-6 bg-white/80 rounded-2xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setIsBookingModalOpen(true)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold transition"
              >
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Book Appointment</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-purple-50 text-purple-700 font-bold hover:bg-purple-100 transition">
                <span className="flex items-center gap-2"><Pill className="w-4 h-4" /> Order Refills</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-red-50 text-red-700 font-bold hover:bg-red-100 transition">
                <span className="flex items-center gap-2"><PhoneCall className="w-4 h-4" /> Emergency Contact</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="glass-panel p-6 bg-white/80 rounded-2xl">
            <h3 className="font-bold text-gray-800">Dr. Sarah Jenkins</h3>
            <p className="text-gray-500 text-sm">Cardiology Follow-up</p>
            
            <div className="mt-4 flex items-center gap-4 text-sm font-medium text-gray-700">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-600" /> Tomorrow, 10:00 AM</span>
              <span className="flex items-center gap-1"><Video className="w-4 h-4 text-purple-600" /> Telehealth</span>
            </div>

            <div className="mt-6 flex gap-3">
              <button 
                onClick={() => navigate('/app/telemedicine/APT-882')}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg shadow-md transition flex items-center justify-center gap-2"
              >
                <Video className="w-4 h-4" /> Join Virtual Appointment
              </button>
              <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition">Reschedule</button>
            </div>
          </div>

          <div className="glass-panel p-6 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl border border-teal-100">
            <h3 className="text-xl font-bold text-teal-900 mb-2 flex items-center gap-2">
              <ShieldCheck className="text-teal-600 w-5 h-5" />
              AI Health Assistant
            </h3>
            <p className="text-teal-800 text-sm mb-4 leading-relaxed">
              Based on your recent lab results, your Vitamin D levels are slightly low. I recommend taking your prescribed supplements with a meal containing healthy fats for better absorption.
            </p>
            <button className="text-sm font-bold text-teal-700 hover:underline">Ask a question &rarr;</button>
          </div>
        </div>
      </div>

      <BookAppointmentModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)}
        onSuccess={() => alert('Appointment successfully booked!')}
      />
    </div>
  );
};

export default PatientDashboard;
