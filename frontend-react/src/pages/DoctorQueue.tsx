import React, { useState } from 'react';
import { TextField, MenuItem, Select, InputLabel, FormControl, Chip } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import HistoryIcon from '@mui/icons-material/History';

const DoctorQueue = () => {
  const [status, setStatus] = useState('ALL');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-panel p-6 border-l-4 border-l-indigo-500 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">My Appointment Queue</h2>
          <p className="text-indigo-300 font-medium">Manage your daily patient flow and follow-ups.</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-white">12</p>
          <p className="text-xs text-gray-400">Total Today</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-panel p-4 flex flex-wrap gap-4 items-center">
        <FormControl size="small" className="min-w-[150px]">
          <InputLabel id="status-label" className="text-gray-300">Status</InputLabel>
          <Select
            labelId="status-label"
            value={status}
            label="Status"
            onChange={(e) => setStatus(e.target.value)}
            sx={{ color: 'white', '.MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' } }}
          >
            <MenuItem value="ALL">All Statuses</MenuItem>
            <MenuItem value="SCHEDULED">Scheduled</MenuItem>
            <MenuItem value="COMPLETED">Completed</MenuItem>
            <MenuItem value="WAITLIST">Waitlist</MenuItem>
          </Select>
        </FormControl>
        
        <TextField 
          type="date" 
          size="small"
          defaultValue="2026-07-22"
          label="Filter Date"
          slotProps={{ inputLabel: { shrink: true } }}
          sx={{ input: { color: 'white' }, label: { color: '#9ca3af' }, '.MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' } }}
        />
        
        <div className="flex-1 text-right">
           <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded shadow transition flex items-center gap-2 ml-auto">
             <EventIcon fontSize="small"/> Quick Follow-up
           </button>
        </div>
      </div>

      {/* Queue List */}
      <div className="space-y-4">
        {/* Patient 1 */}
        <div className="glass-panel p-5 flex flex-col md:flex-row items-center justify-between gap-4 border border-gray-700/50 hover:border-indigo-500/50 transition">
          <div className="flex items-center gap-4 w-full md:w-1/3">
            <div className="w-12 h-12 rounded-full bg-indigo-900/50 flex items-center justify-center font-bold text-indigo-300">
              AS
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Alice Smith</h3>
              <p className="text-xs text-gray-400">ID: PT-2026-4412 • Female • 32 Yrs</p>
            </div>
          </div>
          <div className="flex-1 flex justify-center md:justify-start">
             <Chip label="10:00 AM" color="primary" variant="outlined" size="small" sx={{ mr: 2 }} />
             <Chip label="Scheduled" color="warning" size="small" sx={{ mr: 2 }}/>
             <Chip label="Follow-up" icon={<HistoryIcon />} size="small" className="bg-purple-900/50 text-purple-200 border-purple-700 border" />
          </div>
          <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
             <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded text-sm transition border border-gray-600 flex items-center justify-center gap-1">
               <PersonSearchIcon fontSize="small" /> Profile
             </button>
             <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm transition shadow flex items-center justify-center gap-1">
               <VideoCallIcon fontSize="small" /> Start Consult
             </button>
          </div>
        </div>

        {/* Patient 2 */}
        <div className="glass-panel p-5 flex flex-col md:flex-row items-center justify-between gap-4 border border-gray-700/50 hover:border-indigo-500/50 transition opacity-70">
          <div className="flex items-center gap-4 w-full md:w-1/3">
            <div className="w-12 h-12 rounded-full bg-green-900/50 flex items-center justify-center font-bold text-green-300">
              MR
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Mark Roberts</h3>
              <p className="text-xs text-gray-400">ID: PT-2025-9921 • Male • 55 Yrs</p>
            </div>
          </div>
          <div className="flex-1 flex justify-center md:justify-start">
             <Chip label="09:00 AM" color="primary" variant="outlined" size="small" sx={{ mr: 2 }} />
             <Chip label="Completed" color="success" size="small" sx={{ mr: 2 }}/>
             <Chip label="Initial Consult" size="small" className="bg-gray-800 text-gray-300 border-gray-600 border" />
          </div>
          <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
             <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded text-sm transition border border-gray-600 flex items-center justify-center gap-1">
               View Notes
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DoctorQueue;
