import React, { useState, useEffect } from 'react';
import { Alert, AlertTitle, Chip, TextField, LinearProgress } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import SmartToyIcon from '@mui/icons-material/SmartToy';

const EmergencyTriage = () => {
  const [symptoms, setSymptoms] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [alerts, setAlerts] = useState<string[]>([]);

  // Simulated WebSocket connection for Critical Alerts
  useEffect(() => {
    // In a real implementation, this would connect to ws://.../ws-notifications and subscribe to /topic/emergency-alerts
    const timer = setTimeout(() => {
      setAlerts(prev => [...prev, "EMERGENCY TRIAGE ALERT: Patient requires immediate attention. Department: CARDIOLOGY"]);
    }, 15000); // simulate an alert after 15s

    return () => clearTimeout(timer);
  }, []);

  const handleAnalyze = () => {
    if (!symptoms) return;
    setAnalyzing(true);
    
    // Simulate AI API Call
    setTimeout(() => {
      setAnalyzing(false);
      
      const lowerSymptoms = symptoms.toLowerCase();
      if (lowerSymptoms.includes('chest pain') || lowerSymptoms.includes('heart')) {
        setResult({
          recommendedDepartment: 'CARDIOLOGY',
          urgencyLevel: 'CRITICAL',
          generalAdvice: 'Please remain calm. A medical team has been dispatched immediately.'
        });
        setAlerts(prev => [...prev, "EMERGENCY TRIAGE ALERT: Patient requires immediate attention. Department: CARDIOLOGY"]);
      } else {
        setResult({
          recommendedDepartment: 'GENERAL PRACTICE',
          urgencyLevel: 'LOW',
          generalAdvice: 'Drink plenty of fluids and rest. Please wait in the lobby area.'
        });
      }
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-panel p-6 border-l-4 border-l-red-500 bg-red-900/10">
        <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <LocalHospitalIcon className="text-red-500" fontSize="large" /> 
          Emergency Registration & AI Triage
        </h2>
        <p className="text-red-300 font-medium ml-11">Fast-track critical patients using AI symptom analysis.</p>
      </div>

      {/* Live Alerts Area */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-red-400 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            Live Critical Broadcasts
          </h3>
          {alerts.map((alert, i) => (
             <Alert key={i} severity="error" variant="filled" className="animate-fade-in" icon={<WarningAmberIcon fontSize="inherit" />}>
               <AlertTitle>Critical Alert</AlertTitle>
               {alert}
             </Alert>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Triage Input */}
        <div className="glass-panel p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
             <SmartToyIcon className="text-blue-400"/>
             Describe Symptoms
          </h3>
          
          <TextField
            multiline
            rows={4}
            fullWidth
            placeholder="E.g. Severe chest pain radiating to the left arm, shortness of breath, sweating..."
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            sx={{
              backgroundColor: 'rgba(0,0,0,0.2)',
              borderRadius: 1,
              textarea: { color: 'white' },
              '.MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.2)' },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.4)' },
            }}
          />
          
          <button 
            onClick={handleAnalyze}
            disabled={analyzing || !symptoms}
            className={`mt-4 w-full py-3 rounded-lg font-bold transition shadow-lg ${analyzing || !symptoms ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 text-white'}`}
          >
            {analyzing ? 'AI Analyzing...' : 'Run Emergency Triage'}
          </button>
          
          {analyzing && <LinearProgress color="error" sx={{ mt: 2 }} />}
        </div>

        {/* Triage Output */}
        {result && (
           <div className={`glass-panel p-6 border-t-4 animate-fade-in ${result.urgencyLevel === 'CRITICAL' ? 'border-t-red-500 bg-red-900/20' : 'border-t-green-500'}`}>
              <h3 className="text-xl font-bold mb-4">Triage Results</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-400">Recommended Department</p>
                  <p className="text-2xl font-bold text-white">{result.recommendedDepartment}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-400 mb-1">Urgency Level</p>
                  <Chip 
                    label={result.urgencyLevel} 
                    color={result.urgencyLevel === 'CRITICAL' ? 'error' : 'success'} 
                    className="font-bold"
                  />
                </div>
                
                <div className="bg-gray-800/50 p-4 rounded border border-gray-700">
                  <p className="text-sm text-gray-400 mb-1">General Advice</p>
                  <p className="text-white text-sm">{result.generalAdvice}</p>
                </div>
              </div>
           </div>
        )}
      </div>

    </div>
  );
};

export default EmergencyTriage;
