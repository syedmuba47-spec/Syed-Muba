import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Ticket, 
  Search, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  Download, 
  Trash2, 
  Sparkles,
  Building2,
  User
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Registration } from '../types';

export const MyRegistrationsPage: React.FC = () => {
  const { registrations, cancelRegistration } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Confirmed' | 'Cancelled'>('All');
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);

  const filteredRegistrations = useMemo(() => {
    return registrations.filter(reg => {
      const matchesStatus = statusFilter === 'All' || reg.status === statusFilter;
      const matchesSearch = reg.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            reg.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            reg.registerNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            reg.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [registrations, searchQuery, statusFilter]);

  return (
    <div className="min-h-screen bg-[#F5F7FB] py-10 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-3 py-1 rounded-md">
            Student Portal
          </span>
          <h1 className="text-3xl font-extrabold text-[#10264A]">My Registered Events</h1>
          <p className="text-sm text-gray-600">
            View your event registrations, download digital confirmation passes, and manage bookings.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by event title, ID, name..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            {(['All', 'Confirmed', 'Cancelled'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  statusFilter === status
                    ? 'bg-[#10264A] text-white shadow'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Registrations List */}
        {filteredRegistrations.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm max-w-lg mx-auto">
            <Ticket className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#10264A]">No Registrations Found</h3>
            <p className="text-sm text-gray-500 mt-1">
              You haven't registered for any events yet or none match your filter.
            </p>
            <Link
              to="/events"
              className="mt-4 inline-block bg-[#10264A] text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow"
            >
              Explore Events Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRegistrations.map((reg) => (
              <div 
                key={reg.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-[#10264A]/10 text-[#10264A] px-2.5 py-1 rounded-lg text-xs font-bold">
                      {reg.id}
                    </span>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                      reg.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {reg.status === 'Confirmed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {reg.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#10264A]">{reg.eventTitle}</h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D6AD60]" /> {reg.eventDate}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#D6AD60]" /> {reg.fullName} ({reg.registerNumber})
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#D6AD60]" /> {reg.department}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                  <button
                    onClick={() => setSelectedReg(reg)}
                    className="flex-1 md:flex-none px-4 py-2 bg-gray-100 hover:bg-gray-200 text-[#10264A] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-4 h-4" /> View Pass
                  </button>

                  {reg.status === 'Confirmed' && (
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to cancel this registration?')) {
                          cancelRegistration(reg.id);
                        }
                      }}
                      className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" /> Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View Pass Modal */}
        {selectedReg && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-gray-100 space-y-6 relative animate-in zoom-in-95 duration-200">
              <div className="text-center space-y-2 pb-4 border-b border-gray-100">
                <div className="w-12 h-12 bg-[#10264A] text-[#D6AD60] rounded-2xl flex items-center justify-center mx-auto shadow">
                  <Ticket className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#10264A]">Takshashila University Pass</h3>
                <p className="text-xs text-gray-500">Official Event Entry Pass</p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 space-y-3 border border-gray-100 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Registration ID:</span>
                  <span className="font-bold text-[#10264A]">{selectedReg.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Event Title:</span>
                  <span className="font-semibold text-gray-800 text-right">{selectedReg.eventTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date:</span>
                  <span className="font-semibold text-gray-800">{selectedReg.eventDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Participant Name:</span>
                  <span className="font-semibold text-gray-800">{selectedReg.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Register Number:</span>
                  <span className="font-semibold text-gray-800">{selectedReg.registerNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Department:</span>
                  <span className="font-semibold text-gray-800">{selectedReg.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Year / Study:</span>
                  <span className="font-semibold text-gray-800">{selectedReg.yearOfStudy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className="font-bold text-green-600">{selectedReg.status}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => alert(`Simulated: Pass ${selectedReg.id} downloaded successfully as PDF.`)}
                  className="flex-1 bg-[#10264A] text-white py-2.5 rounded-xl text-xs font-bold shadow hover:bg-opacity-90 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download Pass
                </button>
                <button
                  onClick={() => setSelectedReg(null)}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#10264A] rounded-xl text-xs font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
