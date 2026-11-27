import React, { useState } from 'react';
import { MessageSquareText, Send, CheckCircle2, Users, Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminMessagesPage: React.FC = () => {
  const { events, announcements, sendAnnouncement } = useApp();

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [eventId, setEventId] = useState('all');
  const [targetAudience, setTargetAudience] = useState<'All' | 'Event Participants'>('Event Participants');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;

    const matchingEvent = events.find(ev => ev.id === eventId);

    sendAnnouncement({
      title,
      message,
      eventId: eventId === 'all' ? undefined : eventId,
      eventTitle: matchingEvent ? matchingEvent.title : 'All Campus Events',
      targetAudience,
      channels: { inApp: true, email: true, whatsapp: true }
    });

    setTitle('');
    setMessage('');
    alert('Announcement successfully composed and sent!');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#10264A]">Admin Message Centre</h1>
        <p className="text-sm text-gray-500">Compose university-wide or event-specific announcements and review delivery statuses.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Compose Form */}
        <div className="lg:col-span-1 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-6">
          <h3 className="text-lg font-bold text-[#10264A]">Compose Announcement</h3>

          <form onSubmit={handleSend} className="space-y-4 text-sm">
            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase text-[#10264A]">Announcement Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g. Hackathon Rules Update"
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase text-[#10264A]">Target Event *</label>
              <select
                value={eventId}
                onChange={(e) => setEventId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
              >
                <option value="all">All Campus Events (General)</option>
                {events.map(ev => (
                  <option key={ev.id} value={ev.id}>{ev.title}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase text-[#10264A]">Message Content *</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Type announcement message here..."
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] py-3 rounded-xl font-bold text-sm shadow transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Announcement
            </button>
          </form>
        </div>

        {/* Sent Announcements History */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-6">
          <h3 className="text-lg font-bold text-[#10264A]">Sent Announcements & Delivery Status</h3>

          <div className="space-y-4">
            {announcements.map(ann => (
              <div key={ann.id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-[#10264A]/10 text-[#10264A] px-2.5 py-1 rounded-lg text-xs font-bold">
                    {ann.eventTitle || 'General Notice'}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(ann.sentDate).toLocaleDateString()} {new Date(ann.sentDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <h4 className="font-bold text-[#10264A] text-base">{ann.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{ann.message}</p>

                <div className="flex flex-wrap items-center justify-between pt-2 border-t border-gray-200/60 text-xs text-gray-500">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-green-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {ann.deliveryStatus}
                    </span>
                    <span>•</span>
                    <span>Read by: <strong>{ann.readCount} / {ann.totalRecipients}</strong> students</span>
                  </div>

                  <div className="flex gap-2">
                    {ann.channels.inApp && <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-[10px]">In-App</span>}
                    {ann.channels.email && <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-[10px]">Email</span>}
                    {ann.channels.whatsapp && <span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-[10px]">WhatsApp</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
