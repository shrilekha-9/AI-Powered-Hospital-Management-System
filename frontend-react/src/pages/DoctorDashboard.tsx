import React, { useState } from 'react';
import { 
  Users, Calendar, Clock, Activity, FileText, Beaker, CheckCircle2,
  AlertTriangle, Play, Mic, MessageSquare, Video, Info
} from 'lucide-react';
import { MetricCard } from '../components/ui/MetricCard';
import { ScheduleCalendar } from '../components/ui/ScheduleCalendar';

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState<'queue'|'analytics'|'alerts'>('queue');

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Section */}
      <div className="glass-panel p-8 flex justify-between items-center bg-white/80 border-l-4 border-l-blue-500 shadow-sm rounded-2xl">
        <div>
          <h2 className="text-3xl font-black text-gray-800 mb-2 tracking-tight">Dr. Rakesh Sharma, MD</h2>
          <p className="text-gray-600 font-medium text-lg">Cardiology Department • Shift ends in 4h 30m</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-bold hover:bg-blue-100 transition border border-blue-200">
            <Video className="w-4 h-4" /> Telemedicine
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-bold hover:bg-purple-100 transition border border-purple-200">
            <MessageSquare className="w-4 h-4" /> Chat (3)
          </button>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard title="Today's Patients" value="24" trend="4 completed" icon={Users} colorClass="border-t-blue-500 text-blue-500" />
        <MetricCard title="Avg Consult Time" value="14m" trend="On track" icon={Clock} colorClass="border-t-green-500 text-green-500" />
        <MetricCard title="Pending Reports" value="7" trend="3 require attention" trendUp={false} icon={FileText} colorClass="border-t-orange-500 text-orange-500" />
        <MetricCard title="Lab Requests" value="12" subtitle="Waiting for results" icon={Beaker} colorClass="border-t-purple-500 text-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Schedule */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" /> Today's Schedule
            </h3>
            <button className="text-blue-600 font-bold hover:underline text-sm">View Full Calendar</button>
          </div>
          <ScheduleCalendar />
        </div>

        {/* AI Clinical Assistant Panel */}
        <div className="glass-panel p-6 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-blue-100">
          <h3 className="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-2">
            <Activity className="text-indigo-600 w-5 h-5" />
            AI Clinical Assistant
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-xl shadow-sm border border-indigo-100">
              <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-2">
                <AlertTriangle className="text-amber-500 w-4 h-4" />
                Drug Interaction Alert
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                <span className="font-semibold text-gray-800">Alice Smith (Current Patient):</span> High risk of interaction between currently prescribed <strong>Warfarin</strong> and requested <strong>Aspirin</strong>. 
                Consider alternative analgesics.
              </p>
              <button className="mt-3 text-sm font-bold text-indigo-600 hover:underline">Review Alternatives &rarr;</button>
            </div>

            <div className="p-4 bg-white rounded-xl shadow-sm border border-indigo-100">
              <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-2">
                <Info className="text-blue-500 w-4 h-4" />
                Clinical Suggestion
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                <span className="font-semibold text-gray-800">Bob Johnson (Next Patient):</span> Patient's last 3 HbA1c readings show an upward trend. AI suggests ordering a comprehensive metabolic panel today.
              </p>
              <button className="mt-3 text-sm font-bold text-indigo-600 flex items-center gap-1 hover:underline">
                <CheckCircle2 className="w-4 h-4" /> Add to Lab Requests
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
