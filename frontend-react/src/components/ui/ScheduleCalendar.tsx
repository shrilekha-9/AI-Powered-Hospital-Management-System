import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  type: 'In-Person' | 'Telehealth';
  status: 'Scheduled' | 'Completed' | 'In-Progress';
}

const mockAppointments: Appointment[] = [
  { id: '1', patientName: 'John Doe', time: '09:00 AM', type: 'In-Person', status: 'Completed' },
  { id: '2', patientName: 'Jane Smith', time: '10:30 AM', type: 'Telehealth', status: 'In-Progress' },
  { id: '3', patientName: 'Mike Johnson', time: '01:00 PM', type: 'In-Person', status: 'Scheduled' },
  { id: '4', patientName: 'Emily Davis', time: '03:15 PM', type: 'Telehealth', status: 'Scheduled' },
];

export const ScheduleCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const navigate = useNavigate();

  const nextDay = () => {
    const next = new Date(currentDate);
    next.setDate(currentDate.getDate() + 1);
    setCurrentDate(next);
  };

  const prevDay = () => {
    const prev = new Date(currentDate);
    prev.setDate(currentDate.getDate() - 1);
    setCurrentDate(prev);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Calendar Header */}
      <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-600" /> Daily Schedule
        </h3>
        <div className="flex items-center gap-4">
          <button onClick={prevDay} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition"><ChevronLeft className="w-5 h-5" /></button>
          <span className="font-medium text-gray-700 dark:text-gray-300">
            {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </span>
          <button onClick={nextDay} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="p-4">
        {mockAppointments.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">No appointments scheduled for today.</div>
        ) : (
          <div className="space-y-3">
            {mockAppointments.map((apt) => (
              <div key={apt.id} className={`p-4 rounded-xl border flex justify-between items-center transition ${apt.status === 'In-Progress' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 hover:border-blue-200'}`}>
                <div className="flex gap-4 items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${apt.status === 'In-Progress' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                    {apt.patientName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{apt.patientName}</h4>
                    <div className="flex items-center gap-3 text-sm mt-1">
                      <span className="text-gray-500 dark:text-gray-400 font-medium">{apt.time}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${apt.type === 'Telehealth' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'}`}>
                        {apt.type === 'Telehealth' && <Video className="w-3 h-3 inline mr-1" />}
                        {apt.type}
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <button 
                    onClick={() => apt.status === 'In-Progress' ? navigate(`/app/telemedicine/${apt.id}`) : alert('Opening Profile...')}
                    className="px-4 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-gray-700 dark:hover:bg-gray-600 text-blue-600 dark:text-blue-400 font-bold rounded-lg transition text-sm"
                  >
                    {apt.status === 'In-Progress' ? 'Join Call' : 'View Profile'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
