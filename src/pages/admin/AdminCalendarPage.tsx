import React from 'react';
import { CalendarDays, Plus, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';

export const AdminCalendarPage: React.FC = () => {
  const { events } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#10264A]">Event Calendar Management</h1>
          <p className="text-sm text-gray-500">Overview of all scheduled college events across the academic calendar.</p>
        </div>
        <Link
          to="/admin/events"
          className="bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] px-5 py-2.5 rounded-xl font-bold text-sm shadow transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Event to Calendar
        </Link>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
        <h3 className="text-lg font-bold text-[#10264A]">Scheduled Events Timeline (Spring 2026)</h3>

        <div className="space-y-4 pt-2">
          {events.sort((a,b) => a.date.localeCompare(b.date)).map(ev => (
            <div key={ev.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="bg-[#10264A] text-white px-2.5 py-0.5 rounded text-xs font-bold">
                    {ev.date}
                  </span>
                  <span className="text-xs text-[#D6AD60] font-semibold bg-[#10264A]/10 px-2.5 py-0.5 rounded">
                    {ev.category}
                  </span>
                </div>
                <h4 className="font-bold text-[#10264A] text-base">{ev.title}</h4>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#D6AD60]" /> {ev.time}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#D6AD60]" /> {ev.venue}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right text-xs">
                  <span className="font-bold text-[#10264A] block">{ev.registeredCount} / {ev.totalSeats} registered</span>
                  <span className="text-gray-400">Deadline: {ev.registrationDeadline}</span>
                </div>
                <Link
                  to={`/events/${ev.id}`}
                  className="px-4 py-2 bg-[#10264A] text-white rounded-xl text-xs font-bold shadow hover:bg-opacity-90"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
