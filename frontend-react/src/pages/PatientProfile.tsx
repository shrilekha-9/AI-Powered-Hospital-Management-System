import React, { useState } from 'react';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot, TimelineOppositeContent } from '@mui/lab';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import VaccinesIcon from '@mui/icons-material/Vaccines';

const PatientProfile = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Patient Header */}
      <div className="glass-panel p-6 flex flex-col md:flex-row items-center md:items-start gap-6 border-t-4 border-blue-500">
        <div className="w-24 h-24 rounded-full bg-blue-900/50 flex items-center justify-center text-3xl font-bold text-blue-300 border-2 border-blue-500/30 shadow-lg">
          JD
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold text-white mb-1">John Doe</h2>
          <p className="text-blue-300 font-medium mb-3">ID: PT-2026-8942 • Male • 45 Yrs • Blood Group: O+</p>
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <span className="px-3 py-1 bg-red-900/40 text-red-300 rounded-full text-xs font-semibold border border-red-800">Allergy: Penicillin</span>
            <span className="px-3 py-1 bg-red-900/40 text-red-300 rounded-full text-xs font-semibold border border-red-800">Allergy: Peanuts</span>
            <span className="px-3 py-1 bg-orange-900/40 text-orange-300 rounded-full text-xs font-semibold border border-orange-800">Condition: Hypertension</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 w-full md:w-auto">
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium shadow-md transition w-full">Edit Profile</button>
          <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg font-medium shadow-md transition border border-gray-700 w-full">Print Summary</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-gray-700/50 pb-2">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-medium rounded-t-lg transition ${activeTab === 'overview' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'}`}
        >
          Overview & Vitals
        </button>
        <button 
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 font-medium rounded-t-lg transition ${activeTab === 'timeline' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'}`}
        >
          Medical Timeline
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Vitals */}
          <div className="glass-panel p-6 border-l-4 border-l-green-500">
            <div className="flex items-center gap-2 mb-4">
              <MonitorHeartIcon className="text-green-400" />
              <h3 className="text-xl font-bold">Latest Vitals</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <p className="text-gray-400 text-sm">Blood Pressure</p>
                <p className="text-2xl font-bold text-white">120/80 <span className="text-sm font-normal text-gray-500">mmHg</span></p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <p className="text-gray-400 text-sm">Heart Rate</p>
                <p className="text-2xl font-bold text-white">72 <span className="text-sm font-normal text-gray-500">bpm</span></p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <p className="text-gray-400 text-sm">Temperature</p>
                <p className="text-2xl font-bold text-white">98.6 <span className="text-sm font-normal text-gray-500">°F</span></p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <p className="text-gray-400 text-sm">Weight / Height</p>
                <p className="text-xl font-bold text-white">75kg / 180cm</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4 text-right">Last updated: Today, 09:45 AM</p>
          </div>

          {/* Vaccinations */}
          <div className="glass-panel p-6 border-l-4 border-l-purple-500">
             <div className="flex items-center gap-2 mb-4">
              <VaccinesIcon className="text-purple-400" />
              <h3 className="text-xl font-bold">Vaccination Records</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex justify-between items-center bg-gray-800/30 p-3 rounded border border-gray-700/50">
                <div>
                  <p className="font-medium text-white">COVID-19 (Pfizer)</p>
                  <p className="text-xs text-gray-400">Booster Dose</p>
                </div>
                <span className="text-sm text-gray-300 bg-gray-700 px-2 py-1 rounded">Dec 12, 2024</span>
              </li>
              <li className="flex justify-between items-center bg-gray-800/30 p-3 rounded border border-gray-700/50">
                <div>
                  <p className="font-medium text-white">Influenza</p>
                  <p className="text-xs text-gray-400">Annual Flu Shot</p>
                </div>
                <span className="text-sm text-gray-300 bg-gray-700 px-2 py-1 rounded">Oct 05, 2024</span>
              </li>
              <li className="flex justify-between items-center bg-gray-800/30 p-3 rounded border border-gray-700/50">
                <div>
                  <p className="font-medium text-white">Tetanus (Tdap)</p>
                  <p className="text-xs text-gray-400">Standard</p>
                </div>
                <span className="text-sm text-gray-300 bg-gray-700 px-2 py-1 rounded">Jun 20, 2020</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'timeline' && (
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold mb-6 text-blue-400">Clinical History Timeline</h3>
          <Timeline position="right" sx={{ p: 0, m: 0 }}>
            {/* Timeline Item 1 */}
            <TimelineItem>
              <TimelineOppositeContent sx={{ flex: 0.15, pl: 0, textAlign: 'left' }} className="text-gray-400 font-medium">
                Today, 09:30 AM
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineDot color="primary"><LocalHospitalIcon fontSize="small" /></TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ pb: 4 }}>
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                  <h4 className="text-lg font-bold text-white">Cardiology Consultation</h4>
                  <p className="text-sm text-blue-300 mb-2">Dr. Sarah Jenkins</p>
                  <p className="text-gray-300 text-sm mb-2"><strong className="text-gray-400">Symptoms:</strong> Mild chest pain, shortness of breath after exercise.</p>
                  <p className="text-gray-300 text-sm mb-3"><strong className="text-gray-400">Diagnosis:</strong> Early stage hypertension.</p>
                  <div className="bg-gray-900 p-3 rounded border border-gray-700/50">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">E-Prescription Issued</p>
                    <p className="text-sm font-medium text-green-400">Lisinopril 10mg</p>
                    <p className="text-xs text-gray-400">1 tablet daily in the morning.</p>
                  </div>
                </div>
              </TimelineContent>
            </TimelineItem>

            {/* Timeline Item 2 */}
            <TimelineItem>
              <TimelineOppositeContent sx={{ flex: 0.15, pl: 0, textAlign: 'left' }} className="text-gray-400 font-medium">
                Mar 15, 2025
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineDot color="secondary"><LocalHospitalIcon fontSize="small" /></TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ pb: 4 }}>
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 opacity-80 hover:opacity-100 transition">
                  <h4 className="text-lg font-bold text-white">General Checkup</h4>
                  <p className="text-sm text-blue-300 mb-2">Dr. Emily Smith (General Practice)</p>
                  <p className="text-gray-300 text-sm"><strong className="text-gray-400">Diagnosis:</strong> Routine checkup. All vitals normal. Recommended standard blood panel.</p>
                </div>
              </TimelineContent>
            </TimelineItem>
            
            {/* Timeline Item 3 */}
            <TimelineItem>
              <TimelineOppositeContent sx={{ flex: 0.15, pl: 0, textAlign: 'left' }} className="text-gray-400 font-medium">
                Oct 05, 2024
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineDot color="success"><VaccinesIcon fontSize="small" /></TimelineDot>
              </TimelineSeparator>
              <TimelineContent>
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 opacity-80 hover:opacity-100 transition">
                  <h4 className="text-lg font-bold text-white">Immunization</h4>
                  <p className="text-sm text-blue-300 mb-2">Nurse Practitioner</p>
                  <p className="text-gray-300 text-sm">Administered Annual Flu Shot.</p>
                </div>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        </div>
      )}

    </div>
  );
};

export default PatientProfile;
