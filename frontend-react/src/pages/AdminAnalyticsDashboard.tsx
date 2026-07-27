import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import AssessmentIcon from '@mui/icons-material/Assessment';
import BedIcon from '@mui/icons-material/Bed';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { analyticsService } from '../api/analyticsService';

const AdminAnalyticsDashboard = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const data = await analyticsService.getDashboardMetrics();
        setMetrics(data);
      } catch (err: any) {
        console.error("Failed to load analytics", err);
        setError('Unable to connect to analytics engine.');
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  if (loading) return <div className="text-white text-center p-10 animate-pulse">Loading Analytics Engine...</div>;
  if (error) return <div className="text-red-400 text-center p-10">{error}</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-panel p-6 border-l-4 border-l-purple-500 bg-purple-900/10">
        <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <AssessmentIcon className="text-purple-400" fontSize="large" /> 
          Executive Analytics
        </h2>
        <p className="text-purple-300 font-medium ml-11">Hospital-wide metrics and AI Predictive Insights.</p>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 border-t-4 border-t-blue-500">
          <h3 className="text-gray-400 font-bold flex items-center gap-2 mb-2"><BedIcon /> Bed Occupancy</h3>
          <p className="text-3xl font-bold text-white">{metrics?.occupancyRate || 0}<span className="text-xl text-gray-500">%</span></p>
          <p className="text-sm text-gray-400 mt-2">{metrics?.occupiedBeds || 0} / {metrics?.totalBeds || 0} Beds Occupied</p>
        </div>
        
        <div className="glass-panel p-6 border-t-4 border-t-emerald-500">
          <h3 className="text-gray-400 font-bold flex items-center gap-2 mb-2"><AttachMoneyIcon /> Total Revenue</h3>
          <p className="text-3xl font-bold text-white">${(metrics?.totalRevenue || 0).toLocaleString()}</p>
          <p className="text-sm text-gray-400 mt-2">Across all recorded invoices</p>
        </div>
        
        <div className="glass-panel p-6 border-t-4 border-t-red-500 bg-red-900/10">
          <h3 className="text-gray-400 font-bold flex items-center gap-2 mb-2"><WarningAmberIcon className="text-red-400" /> Total Patients</h3>
          <p className="text-3xl font-bold text-white text-blue-400">{metrics?.totalPatients || 0}</p>
          <p className="text-sm text-gray-400 mt-2">Registered in the system</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Revenue Trend */}
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold text-white mb-4">Revenue Trend (YTD)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metrics?.revenueTrend || []} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <RechartsTooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#34D399" activeDot={{ r: 8 }} strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Admissions */}
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold text-white mb-4">Admissions by Department</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics?.departmentStats || []} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <RechartsTooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }} cursor={{fill: '#374151'}} />
                <Legend />
                <Bar dataKey="value" fill="#60A5FA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Risk Table */}
      <div className="glass-panel p-6 border-t-4 border-t-red-500">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          AI Predictive Readmission Risk (30-Days)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-800/50 text-gray-300 border-b border-gray-700 text-sm">
                <th className="p-4 font-semibold">Patient Name</th>
                <th className="p-4 font-semibold">Primary Diagnosis</th>
                <th className="p-4 font-semibold">AI Risk Score</th>
                <th className="p-4 font-semibold">Identified Risk Factors</th>
                <th className="p-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              <tr className="hover:bg-gray-800/30 transition">
                <td className="p-4 font-medium text-white">Michael Chang</td>
                <td className="p-4 text-gray-400">Congestive Heart Failure</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-red-400 font-bold text-lg">87%</span>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 w-[87%]"></div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-gray-400">High BP history, missed previous follow-up.</td>
                <td className="p-4 text-right">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition">Schedule Follow-up</button>
                </td>
              </tr>
              <tr className="hover:bg-gray-800/30 transition">
                <td className="p-4 font-medium text-white">Sarah Jenkins</td>
                <td className="p-4 text-gray-400">Type 2 Diabetes</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-orange-400 font-bold text-lg">65%</span>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500 w-[65%]"></div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-gray-400">Fluctuating glucose levels post-discharge.</td>
                <td className="p-4 text-right">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs transition">Schedule Follow-up</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default AdminAnalyticsDashboard;
