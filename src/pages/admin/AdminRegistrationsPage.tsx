import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  Download, 
  Trash2, 
  Eye, 
  Building2, 
  Calendar, 
  Mail, 
  Phone,
  Filter
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Registration } from '../../types';

export const AdminRegistrationsPage: React.FC = () => {
  const { registrations, events, deleteRegistration } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [eventFilter, setEventFilter] = useState('All');
  const [selectedStudent, setSelectedStudent] = useState<Registration | null>(null);

  const departments = ['All', 'Computer Science & Engineering', 'Electronics & Communication', 'Mechanical Engineering', 'Civil Engineering', 'Information Technology'];

  const filteredRegistrations = useMemo(() => {
    return registrations.filter(reg => {
      const matchesDept = departmentFilter === 'All' || reg.department === departmentFilter;
      const matchesEvent = eventFilter === 'All' || reg.eventId === eventFilter;
      const matchesSearch = reg.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            reg.registerNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            reg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            reg.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDept && matchesEvent && matchesSearch;
    });
  }, [registrations, departmentFilter, eventFilter, searchQuery]);

  const handleDownloadCSV = () => {
    const headers = ['Registration ID,Event Title,Full Name,Register Number,Department,Year of Study,Email,Mobile,Gender,College Name,Registration Date,Status\n'];
    const rows = filteredRegistrations.map(r => 
      `"${r.id}","${r.eventTitle}","${r.fullName}","${r.registerNumber}","${r.department}","${r.yearOfStudy}","${r.email}","${r.mobile}","${r.gender}","${r.collegeName}","${r.registrationDate}","${r.status}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + headers.concat(rows).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'apex_event_registrations.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#10264A]">Participants & Registrations</h1>
          <p className="text-sm text-gray-500">Manage all student registrations, export CSV records, and inspect participant profiles.</p>
        </div>
        <button
          onClick={handleDownloadCSV}
          className="bg-[#10264A] hover:bg-opacity-90 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#D6AD60]" /> Export Records as CSV
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student name, reg no, email..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
          />
        </div>

        <div>
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
          >
            {departments.map(d => (
              <option key={d} value={d}>Department: {d}</option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
          >
            <option value="All">All Events</option>
            {events.map(ev => (
              <option key={ev.id} value={ev.id}>{ev.title}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Registrations Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#10264A] text-white text-xs uppercase tracking-wider">
                <th className="p-4">Reg ID</th>
                <th className="p-4">Student Name</th>
                <th className="p-4">Register No</th>
                <th className="p-4">Department & Year</th>
                <th className="p-4">Event Registered</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">
                    No participant records found matching filters.
                  </td>
                </tr>
              ) : (
                filteredRegistrations.map(reg => (
                  <tr key={reg.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="p-4 font-bold text-[#10264A]">{reg.id}</td>
                    <td className="p-4 font-semibold text-gray-800">
                      <div>{reg.fullName}</div>
                      <div className="text-xs text-gray-400 font-normal">{reg.email}</div>
                    </td>
                    <td className="p-4 font-mono text-xs text-gray-600">{reg.registerNumber}</td>
                    <td className="p-4 text-xs text-gray-600">
                      <div className="font-medium">{reg.department}</div>
                      <div className="text-gray-400">{reg.yearOfStudy}</div>
                    </td>
                    <td className="p-4 font-medium text-[#10264A] max-w-xs truncate">
                      {reg.eventTitle}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        reg.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {reg.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedStudent(reg)}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete registration ${reg.id}?`)) {
                            deleteRegistration(reg.id);
                          }
                        }}
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        title="Delete Registration"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-6 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-2.5 py-1 rounded-md">
                  Student Record
                </span>
                <h3 className="text-xl font-bold text-[#10264A] mt-1">{selectedStudent.fullName}</h3>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <div className="bg-gray-50 rounded-2xl p-5 space-y-3 text-sm border border-gray-100">
              <div className="flex justify-between">
                <span className="text-gray-500">Registration ID:</span>
                <span className="font-bold text-[#10264A]">{selectedStudent.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Register Number:</span>
                <span className="font-semibold text-gray-800">{selectedStudent.registerNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Department:</span>
                <span className="font-semibold text-gray-800">{selectedStudent.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Year of Study:</span>
                <span className="font-semibold text-gray-800">{selectedStudent.yearOfStudy}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Email Address:</span>
                <span className="font-semibold text-gray-800">{selectedStudent.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Mobile Number:</span>
                <span className="font-semibold text-gray-800">{selectedStudent.mobile}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Gender:</span>
                <span className="font-semibold text-gray-800">{selectedStudent.gender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">College Name:</span>
                <span className="font-semibold text-gray-800">{selectedStudent.collegeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Registered Event:</span>
                <span className="font-semibold text-[#10264A] text-right">{selectedStudent.eventTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status:</span>
                <span className="font-bold text-green-600">{selectedStudent.status}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-6 py-2.5 bg-[#10264A] text-white rounded-xl font-bold text-xs"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
