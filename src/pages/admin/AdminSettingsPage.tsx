import React from 'react';
import { Settings, RefreshCcw, ShieldCheck, Database, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminSettingsPage: React.FC = () => {
  const { resetToDefault, adminEmail } = useApp();

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all events and registrations to initial demonstration mock data?')) {
      resetToDefault();
      alert('System successfully reset to default demonstration data.');
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-[#10264A]">System Settings & Demo Data</h1>
        <p className="text-sm text-gray-500">Configure administrator account preferences and manage local storage demonstration state.</p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-6">
        <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
          <div className="w-12 h-12 rounded-2xl bg-[#10264A] text-[#D6AD60] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-[#10264A] text-lg">Administrator Profile</h3>
            <p className="text-xs text-gray-500">Takshashila University System Controller</p>
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">Admin Email:</span>
            <span className="font-bold text-[#10264A]">{adminEmail}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">Access Role:</span>
            <span className="font-bold text-green-600">Super Administrator</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-500">Data Persistence:</span>
            <span className="font-semibold text-gray-700">Browser localStorage (Active)</span>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100 space-y-4">
          <h4 className="font-bold text-[#10264A] text-sm">Reset Demonstration Data</h4>
          <p className="text-xs text-gray-600">
            If you have added custom events or registrations and want to restore the clean initial state for demonstration purposes, click below.
          </p>
          <button
            onClick={handleReset}
            className="bg-red-50 hover:bg-red-100 text-red-600 px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border border-red-200"
          >
            <RefreshCcw className="w-4 h-4" /> Reset to Initial Demo Data
          </button>
        </div>
      </div>
    </div>
  );
};
