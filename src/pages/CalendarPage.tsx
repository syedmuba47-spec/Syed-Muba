import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Plus, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CollegeEvent } from '../types';

export const CalendarPage: React.FC = () => {
  const { events, isAdminLoggedIn } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1)); // April 2026 default
  const [selectedDayEvents, setSelectedDayEvents] = useState<{ dateStr: string; events: CollegeEvent[] } | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Get first day of month and total days
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Technical': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Cultural': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Sports': return 'bg-green-100 text-green-700 border-green-200';
      case 'Workshop': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Symposium': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Build grid days
  const calendarDays = [];
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= totalDays; day++) {
    const monthStr = String(month + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    const dateStr = `${year}-${monthStr}-${dayStr}`;
    calendarDays.push({ day, dateStr });
  }

  return (
    <div className="min-h-screen bg-[#F5F7FB] py-10 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-3 py-1 rounded-md">
              Schedule Overview
            </span>
            <h1 className="text-3xl font-extrabold text-[#10264A] mt-2">University Event Calendar</h1>
            <p className="text-sm text-gray-600">Click on any date to view scheduled events or add new ones (Admin).</p>
          </div>

          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-100">
            <button
              onClick={prevMonth}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-[#10264A]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-bold text-base text-[#10264A] min-w-[140px] text-center">
              {monthNames[month]} {year}
            </span>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-[#10264A]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Calendar Grid Container */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Days of week header */}
          <div className="grid grid-cols-7 bg-[#10264A] text-white text-center py-3 text-xs sm:text-sm font-bold">
            {daysOfWeek.map(d => (
              <div key={d}>{d}</div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 divide-x divide-y divide-gray-100 bg-gray-50">
            {calendarDays.map((item, index) => {
              if (!item) {
                return <div key={`empty-${index}`} className="min-h-[110px] bg-gray-100/50" />;
              }

              const dayEvents = events.filter(e => e.isPublished && e.date === item.dateStr);
              const isToday = item.dateStr === '2026-04-15'; // Demo today date

              return (
                <div
                  key={item.dateStr}
                  onClick={() => setSelectedDayEvents({ dateStr: item.dateStr, events: dayEvents })}
                  className={`min-h-[120px] p-2 sm:p-3 bg-white hover:bg-blue-50/30 transition-colors cursor-pointer flex flex-col justify-between ${
                    isToday ? 'bg-amber-50/50 ring-2 ring-[#D6AD60] ring-inset' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs sm:text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center ${
                      isToday ? 'bg-[#D6AD60] text-[#10264A]' : 'text-gray-700'
                    }`}>
                      {item.day}
                    </span>
                    {dayEvents.length > 0 && (
                      <span className="text-[10px] bg-[#10264A] text-white px-1.5 py-0.5 rounded-full font-bold">
                        {dayEvents.length} event{dayEvents.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 mt-2 overflow-hidden flex-1">
                    {dayEvents.slice(0, 2).map(ev => (
                      <div
                        key={ev.id}
                        className={`text-[10px] sm:text-xs px-2 py-1 rounded border truncate font-medium ${getCategoryColor(ev.category)}`}
                        title={ev.title}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="text-[10px] text-gray-400 font-semibold pl-1">
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Modal */}
        {selectedDayEvents && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-6 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-2.5 py-1 rounded-md">
                    Schedule Details
                  </span>
                  <h3 className="text-xl font-bold text-[#10264A] mt-1">{selectedDayEvents.dateStr}</h3>
                </div>
                <button
                  onClick={() => setSelectedDayEvents(null)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 max-h-80 overflow-y-auto">
                {selectedDayEvents.events.length === 0 ? (
                  <div className="text-center py-8 text-gray-500 text-sm">
                    No events scheduled on this date.
                    {isAdminLoggedIn && (
                      <div className="mt-4">
                        <Link
                          to="/admin/events"
                          className="inline-flex items-center gap-2 bg-[#10264A] text-white px-4 py-2 rounded-xl text-xs font-bold"
                        >
                          <Plus className="w-4 h-4" /> Add Event for this Date
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  selectedDayEvents.events.map(ev => (
                    <div key={ev.id} className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${getCategoryColor(ev.category)}`}>
                          {ev.category}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#D6AD60]" /> {ev.time}
                        </span>
                      </div>
                      <h4 className="font-bold text-[#10264A]">{ev.title}</h4>
                      <p className="text-xs text-gray-600 line-clamp-1">{ev.description}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#D6AD60]" /> {ev.venue}
                        </span>
                        <Link
                          to={`/events/${ev.id}`}
                          className="text-xs font-bold text-[#10264A] hover:text-[#D6AD60]"
                        >
                          View Details &rarr;
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                {isAdminLoggedIn && selectedDayEvents.events.length > 0 && (
                  <Link
                    to="/admin/events"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#10264A] hover:underline"
                  >
                    <Plus className="w-4 h-4" /> Manage Events in Admin
                  </Link>
                )}
                <button
                  onClick={() => setSelectedDayEvents(null)}
                  className="ml-auto px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#10264A] rounded-xl text-xs font-bold"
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
