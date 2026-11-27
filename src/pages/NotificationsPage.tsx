import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Bell, 
  CheckCircle2, 
  CheckCheck, 
  Calendar, 
  ArrowRight, 
  Sparkles,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-[#F5F7FB] py-10 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-3 py-1 rounded-md">
              Alerts & Updates
            </span>
            <h1 className="text-3xl font-extrabold text-[#10264A] mt-2">Notification Centre</h1>
            <p className="text-sm text-gray-600">Stay updated with event confirmations, reminders, and venue changes.</p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="inline-flex items-center gap-2 bg-[#10264A] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow hover:bg-opacity-90 transition-all self-start sm:self-auto"
            >
              <CheckCheck className="w-4 h-4 text-[#D6AD60]" /> Mark All as Read
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
              <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[#10264A]">No Notifications</h3>
              <p className="text-sm text-gray-500 mt-1">You are all caught up with your notifications.</p>
            </div>
          ) : (
            notifications.map(notif => (
              <div
                key={notif.id}
                onClick={() => {
                  markNotificationRead(notif.id);
                  if (notif.link) navigate(notif.link);
                }}
                className={`bg-white rounded-2xl p-6 shadow-sm border transition-all cursor-pointer flex gap-4 items-start ${
                  !notif.read ? 'border-blue-200 bg-blue-50/20 shadow-md' : 'border-gray-100 hover:shadow-md'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  notif.type === 'confirmation' ? 'bg-green-100 text-green-700' :
                  notif.type === 'reminder' ? 'bg-amber-100 text-amber-700' :
                  notif.type === 'venue' ? 'bg-blue-100 text-blue-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  <Bell className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-[#10264A] text-base truncate">{notif.title}</h3>
                    {!notif.read && (
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600 flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{notif.message}</p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-gray-400">
                      {new Date(notif.date).toLocaleDateString()} at {new Date(notif.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {notif.link && (
                      <span className="text-xs font-bold text-[#10264A] hover:text-[#D6AD60] flex items-center gap-1">
                        View Details <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
