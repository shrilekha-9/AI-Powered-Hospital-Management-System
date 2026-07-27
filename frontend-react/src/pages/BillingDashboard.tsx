import React from 'react';
import { Chip, Divider } from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import SecurityIcon from '@mui/icons-material/Security';

const BillingDashboard = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-panel p-6 border-l-4 border-l-emerald-500 bg-emerald-900/10 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <AccountBalanceWalletIcon className="text-emerald-400" fontSize="large" /> 
            Billing & Insurance
          </h2>
          <p className="text-emerald-300 font-medium ml-11">Manage invoices, line items, and insurance claims.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Invoice Section */}
        <div className="glass-panel p-6 border-t-4 border-t-emerald-500">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
            <ReceiptLongIcon className="text-emerald-400" /> Recent Invoices
          </h3>
          
          <div className="space-y-4">
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-lg text-white">INV-2026-9042</h4>
                  <p className="text-xs text-gray-400">Patient: John Doe • Date: Today</p>
                </div>
                <Chip label="Partially Paid" color="warning" size="small" />
              </div>
              
              <div className="bg-gray-900/50 rounded p-3 mb-3 border border-gray-800">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Consultation Fee</span>
                  <span className="text-white">$150.00</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Lipid Panel (Lab)</span>
                  <span className="text-white">$75.00</span>
                </div>
                <Divider className="my-2 bg-gray-700" />
                <div className="flex justify-between font-bold">
                  <span className="text-gray-300">Total Net Amount</span>
                  <span className="text-emerald-400">$225.00</span>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded text-sm transition shadow">Record Payment</button>
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded text-sm transition">View PDF</button>
              </div>
            </div>
          </div>
        </div>

        {/* Insurance Claims Section */}
        <div className="glass-panel p-6 border-t-4 border-t-blue-500">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
            <SecurityIcon className="text-blue-400" /> Insurance Claims
          </h3>
          
          <div className="space-y-4">
             <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-lg text-white">BlueCross BlueShield</h4>
                  <p className="text-xs text-gray-400">Policy: POL-994821 • Patient: Alice Smith</p>
                </div>
                <Chip label="SUBMITTED" color="primary" size="small" />
              </div>
              
              <div className="flex gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500">Claim Amount</p>
                  <p className="text-lg font-bold text-white">$1,450.00</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Approved Amount</p>
                  <p className="text-lg font-bold text-gray-400">Pending</p>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm transition shadow">Process Response</button>
              </div>
            </div>
            
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 opacity-70">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-lg text-white">Medicare</h4>
                  <p className="text-xs text-gray-400">Policy: MED-112233 • Patient: Mark Roberts</p>
                </div>
                <Chip label="APPROVED" color="success" size="small" />
              </div>
              
              <div className="flex gap-4">
                <div>
                  <p className="text-xs text-gray-500">Claim Amount</p>
                  <p className="text-lg font-bold text-gray-300">$850.00</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Approved Amount</p>
                  <p className="text-lg font-bold text-emerald-400">$850.00</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default BillingDashboard;
