import React, { useState } from 'react';
import { Chip, IconButton } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import AssessmentIcon from '@mui/icons-material/Assessment';

const PharmacyInventory = () => {
  const [activeTab, setActiveTab] = useState('inventory');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-panel p-6 border-l-4 border-l-teal-500 bg-teal-900/10 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <LocalPharmacyIcon className="text-teal-400" fontSize="large" /> 
            Pharmacy & Inventory
          </h2>
          <p className="text-teal-300 font-medium ml-11">Monitor stock, batches, and auto-reorders.</p>
        </div>
        <div className="text-right">
           <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded shadow transition flex items-center gap-2">
             <AddShoppingCartIcon fontSize="small"/> Receive Stock
           </button>
        </div>
      </div>

      <div className="flex space-x-2 border-b border-gray-700/50 pb-2">
        <button 
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2 font-medium rounded-t-lg transition ${activeTab === 'inventory' ? 'text-teal-400 border-b-2 border-teal-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'}`}
        >
          All Inventory
        </button>
        <button 
          onClick={() => setActiveTab('alerts')}
          className={`px-4 py-2 font-medium rounded-t-lg transition flex items-center gap-2 ${activeTab === 'alerts' ? 'text-red-400 border-b-2 border-red-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'}`}
        >
          <WarningAmberIcon fontSize="small" className={activeTab === 'alerts' ? 'text-red-400' : 'text-red-900'} />
          Low Stock Alerts
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-800/50 text-gray-300 border-b border-gray-700 text-sm">
              <th className="p-4 font-semibold">SKU / Item Name</th>
              <th className="p-4 font-semibold">Batch No.</th>
              <th className="p-4 font-semibold">Expiry Date</th>
              <th className="p-4 font-semibold">Stock Level</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            
            <tr className="hover:bg-gray-800/30 transition group">
              <td className="p-4">
                <p className="font-bold text-white group-hover:text-teal-400 transition">Paracetamol 500mg</p>
                <p className="text-xs text-gray-400">SKU-MED-1002</p>
              </td>
              <td className="p-4 text-sm font-mono text-gray-300">BT-2025-A1</td>
              <td className="p-4 text-sm text-gray-300">Oct 2026</td>
              <td className="p-4">
                <p className="text-lg font-bold text-white">4,200 <span className="text-xs font-normal text-gray-500">units</span></p>
                <p className="text-xs text-gray-500">Min: 1,000</p>
              </td>
              <td className="p-4">
                <Chip label="Healthy" color="success" size="small" variant="outlined" />
              </td>
              <td className="p-4 text-right">
                <IconButton size="small" className="text-teal-400 hover:bg-teal-900/30"><AssessmentIcon fontSize="small" /></IconButton>
              </td>
            </tr>

            <tr className="hover:bg-gray-800/30 transition group bg-red-900/10">
              <td className="p-4">
                <p className="font-bold text-white group-hover:text-teal-400 transition">Amoxicillin 250mg</p>
                <p className="text-xs text-gray-400">SKU-MED-3042</p>
              </td>
              <td className="p-4 text-sm font-mono text-gray-300">BT-2024-X9</td>
              <td className="p-4 text-sm text-gray-300">Dec 2025</td>
              <td className="p-4">
                <p className="text-lg font-bold text-red-400">120 <span className="text-xs font-normal text-gray-500">units</span></p>
                <p className="text-xs text-gray-500">Min: 500</p>
              </td>
              <td className="p-4">
                <Chip label="Critical Stock" color="error" size="small" />
              </td>
              <td className="p-4 text-right">
                <button className="bg-red-600/20 hover:bg-red-600 border border-red-500 text-red-200 text-xs px-3 py-1 rounded transition">Auto-Reorder</button>
              </td>
            </tr>
            
            <tr className="hover:bg-gray-800/30 transition group bg-orange-900/10">
              <td className="p-4">
                <p className="font-bold text-white group-hover:text-teal-400 transition">Surgical Masks</p>
                <p className="text-xs text-gray-400">SKU-EQ-9001</p>
              </td>
              <td className="p-4 text-sm font-mono text-gray-300">BT-EQ-M12</td>
              <td className="p-4 text-sm text-orange-300">N/A</td>
              <td className="p-4">
                <p className="text-lg font-bold text-orange-400">1,050 <span className="text-xs font-normal text-gray-500">units</span></p>
                <p className="text-xs text-gray-500">Min: 1,000</p>
              </td>
              <td className="p-4">
                <Chip label="Low Stock" color="warning" size="small" variant="outlined" />
              </td>
              <td className="p-4 text-right">
                 <IconButton size="small" className="text-teal-400 hover:bg-teal-900/30"><AssessmentIcon fontSize="small" /></IconButton>
              </td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PharmacyInventory;
