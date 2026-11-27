import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarDays, 
  Users, 
  Ticket, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Sparkles,
  Building2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { events, registrations, announcements } = useApp();

  const totalEvents = events.length;
  const totalRegistrations = registrations.length;
  const confirmedRegistrations = registrations.filter(r => r.status === 'Confirmed').length;
  const activeEventsCount = events.filter(e => e.isPublished).length;

  const recentRegistrations = registrations.slice(0, 5);
  const upcomingEvents = events.filter(e => e.isPublished).slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Top Welcome Card */}
      <div className="bg-[#10264A] text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="bg-[#D6AD60] text-[#10264A] px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
            Admin Control Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Welcome back, Administrator</h1>
          <p className="text-sm text-gray-300">
            Monitor real-time college event registrations, participant records, and university announcements.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/admin/events"
            className="bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow transition-all flex items-center gap-2"
          >
            <CalendarDays className="w-4 h-4" /> Manage Events
          </Link>
          <Link
            to="/admin/registrations"
            className="bg-white/15 hover:bg-white/25 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2"
          >
            <Users className="w-4 h-4" /> View Participants
          </Link>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Events</span>
            <div className="text-3xl font-extrabold text-[#10264A]">{totalEvents}</div>
            <span className="text-xs text-green-600 font-semibold">{activeEventsCount} active published</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#10264A]/10 text-[#10264A] flex items-center justify-center">
            <CalendarDays className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Registrations</span>
            <div className="text-3xl font-extrabold text-[#10264A]">{totalRegistrations}</div>
            <span className="text-xs text-green-600 font-semibold">{confirmedRegistrations} confirmed passes</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#D6AD60]/20 text-[#10264A] flex items-center justify-center">
            <Ticket className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Student Capacity</span>
            <div className="text-3xl font-extrabold text-[#10264A]">1,420</div>
            <span className="text-xs text-blue-600 font-semibold">Across all venues</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Announcements</span>
            <div className="text-3xl font-extrabold text-[#10264A]">{announcements.length}</div>
            <span className="text-xs text-purple-600 font-semibold">Sent to participants</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Two Columns: Recent Registrations & Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Registrations */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#10264A]">Recent Registrations</h3>
            <Link to="/admin/registrations" className="text-xs font-bold text-[#10264A] hover:text-[#D6AD60]">
              View All &rarr;
            </Link>
          </div>

          <div className="space-y-3">
            {recentRegistrations.map((reg) => (
              <div key={reg.id} className="p-4 bg-gray-50 rounded-xl flex items-center justify-between border border-gray-100">
                <div className="space-y-1 min-w-0 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#10264A] truncate">{reg.fullName}</span>
                    <span className="text-[10px] bg-gray-200 text-gray-700 px-2 py-0.5 rounded font-mono">{reg.registerNumber}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{reg.eventTitle}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-bold block">
                    {reg.status}
                  </span>
                  <span className="text-[10px] text-gray-400 mt-1 block">{reg.department.split(' ')[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#10264A]">Upcoming Events Status</h3>
            <Link to="/admin/events" className="text-xs font-bold text-[#10264A] hover:text-[#D6AD60]">
              Manage &rarr;
            </Link>
          </div>

          <div className="space-y-3">
            {upcomingEvents.map((ev) => {
              const percentage = Math.round((ev.registeredCount / ev.totalSeats) * 100);
              return (
                <div key={ev.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#10264A] truncate">{ev.title}</span>
                    <span className="text-xs font-semibold text-gray-500">{ev.registeredCount}/{ev.totalSeats} seats</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${percentage > 90 ? 'bg-red-500' : 'bg-[#D6AD60]'}`}
                      style={{ width: `${Math.min(100, percentage)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-gray-500">
                    <span>{ev.category} • {ev.date}</span>
                    <span className="font-bold text-[#10264A]">{percentage}% Filled</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
