import React from 'react';
import { Chip, IconButton } from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import VisibilityIcon from '@mui/icons-material/Visibility';

const LabDiagnostics = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-panel p-6 border-l-4 border-l-cyan-500 bg-cyan-900/10 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <ScienceIcon className="text-cyan-400" fontSize="large" /> 
            Lab & Diagnostics
          </h2>
          <p className="text-cyan-300 font-medium ml-11">Manage test results, PDF reports, and HL7 integrations.</p>
        </div>
        <div className="text-right">
           <button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded shadow transition flex items-center gap-2">
             <CloudUploadIcon fontSize="small"/> Upload Results
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {/* Lab Result 1 */}
        <div className="glass-panel p-5 border border-gray-700 hover:border-cyan-500/50 transition">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="font-bold text-lg text-white">Complete Blood Count (CBC)</h3>
              <p className="text-sm text-gray-400 mb-2">Patient: Alice Smith (PT-2026-4412) • Ordered By: Dr. Jenkins</p>
              <div className="flex gap-2 items-center">
                 <Chip label="Completed" color="success" size="small" />
                 <span className="text-xs text-gray-500">Processed: Today, 10:15 AM</span>
              </div>
            </div>
            
            <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-800 flex-1 w-full md:w-auto">
               <p className="text-xs font-mono text-cyan-300 mb-1 flex justify-between">
                 <span>HL7 Payload Received</span>
                 <span className="text-gray-500">ORU^R01</span>
               </p>
               <p className="text-sm text-gray-300">WBC: 6.5 x10^3/uL, RBC: 4.8 x10^6/uL, HGB: 13.5 g/dL. All within normal limits.</p>
            </div>
            
            <div className="flex gap-2">
               <button className="bg-gray-800 hover:bg-gray-700 text-cyan-400 p-2 rounded transition border border-gray-700 flex items-center justify-center" title="View Full HL7">
                 <VisibilityIcon fontSize="small" />
               </button>
               <button className="bg-gray-800 hover:bg-gray-700 text-red-400 p-2 rounded transition border border-gray-700 flex items-center justify-center" title="View PDF Report">
                 <PictureAsPdfIcon fontSize="small" />
               </button>
            </div>
          </div>
        </div>

        {/* Lab Result 2 */}
        <div className="glass-panel p-5 border border-gray-700 hover:border-cyan-500/50 transition opacity-80">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="font-bold text-lg text-white">Lipid Panel</h3>
              <p className="text-sm text-gray-400 mb-2">Patient: John Doe (PT-2026-8942) • Ordered By: Dr. Smith</p>
              <div className="flex gap-2 items-center">
                 <Chip label="Pending" color="warning" size="small" variant="outlined" />
                 <span className="text-xs text-gray-500">Ordered: Yesterday</span>
              </div>
            </div>
            
            <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-800 flex-1 w-full md:w-auto flex items-center justify-center h-[72px]">
               <p className="text-sm text-gray-500 animate-pulse">Awaiting lab machinery output...</p>
            </div>
            
            <div className="flex gap-2">
               <button className="bg-cyan-900/40 text-cyan-400 px-4 py-2 rounded text-sm font-medium border border-cyan-800 hover:bg-cyan-800 transition">
                 Manual Upload
               </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LabDiagnostics;
