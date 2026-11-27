import React, { useState } from 'react';
import { BellRing, Send, CheckCircle2, Smartphone, Mail, Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminNotificationsPage: React.FC = () => {
  const { events, sendAnnouncement } = useApp();

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [eventId, setEventId] = useState(events[0]?.id || '');
  const [channels, setChannels] = useState({
    inApp: true,
    email: true,
    whatsapp: false
  });
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;

    const selectedEv = events.find(e => e.id === eventId);

    sendAnnouncement({
      title,
      message,
      eventId,
      eventTitle: selectedEv ? selectedEv.title : 'General Notification',
      targetAudience: 'Event Participants',
      channels
    });

    setSuccessMsg(true);
    setTitle('');
    setMessage('');
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-[#10264A]">Notification & Alert Manager</h1>
        <p className="text-sm text-gray-500">Prepare and broadcast notifications across In-App, Email, and WhatsApp simulation channels.</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-2xl text-sm font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
          <span>Notification successfully broadcasted to selected channels! (Demo simulation)</span>
        </div>
      )}

      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
        <form onSubmit={handleSend} className="space-y-6">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase text-[#10264A]">Notification Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g. Important Venue Update for Hackathon"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase text-[#10264A]">Target Event *</label>
            <select
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
            >
              {events.map(ev => (
                <option key={ev.id} value={ev.id}>{ev.title} ({ev.category})</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase text-[#10264A]">Notification Message *</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Enter complete notification details..."
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase text-[#10264A]">Broadcast Channels</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={channels.inApp}
                  onChange={(e) => setChannels({ ...channels, inApp: e.target.checked })}
                  className="w-4 h-4 text-[#10264A] rounded"
                />
                <div className="flex items-center gap-2 text-sm font-semibold text-[#10264A]">
                  <Globe className="w-4 h-4 text-[#D6AD60]" /> In-App Alert
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={channels.email}
                  onChange={(e) => setChannels({ ...channels, email: e.target.checked })}
                  className="w-4 h-4 text-[#10264A] rounded"
                />
                <div className="flex items-center gap-2 text-sm font-semibold text-[#10264A]">
                  <Mail className="w-4 h-4 text-[#D6AD60]" /> Email Broadcast
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={channels.whatsapp}
                  onChange={(e) => setChannels({ ...channels, whatsapp: e.target.checked })}
                  className="w-4 h-4 text-[#10264A] rounded"
                />
                <div className="flex items-center gap-2 text-sm font-semibold text-[#10264A]">
                  <Smartphone className="w-4 h-4 text-[#D6AD60]" /> WhatsApp Alert
                </div>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              className="bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] px-8 py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Broadcast Notification Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
