import React, { useState } from 'react';
import { 
  CalendarDays, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  Search, 
  Sparkles, 
  Building2, 
  MapPin, 
  Clock, 
  Calendar,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CollegeEvent, EventCategory } from '../../types';

export const AdminEventsPage: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    fullDescription: '',
    category: 'Technical' as EventCategory,
    date: '2026-05-20',
    time: '10:00 AM - 04:00 PM',
    venue: 'Auditorium Hall B',
    department: 'Department of Computer Science & Engineering',
    registrationDeadline: '2026-05-15',
    totalSeats: 150,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
    coordinatorName: 'Dr. John Doe',
    coordinatorEmail: 'john.doe@apex.edu',
    coordinatorPhone: '+1 (555) 019-9988'
  });

  const handleOpenAddModal = () => {
    setEditingEventId(null);
    setFormData({
      title: '',
      description: '',
      fullDescription: '',
      category: 'Technical',
      date: '2026-05-20',
      time: '10:00 AM - 04:00 PM',
      venue: 'Auditorium Hall B',
      department: 'Department of Computer Science & Engineering',
      registrationDeadline: '2026-05-15',
      totalSeats: 150,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      isPublished: true,
      coordinatorName: 'Dr. John Doe',
      coordinatorEmail: 'john.doe@apex.edu',
      coordinatorPhone: '+1 (555) 019-9988'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (ev: CollegeEvent) => {
    setEditingEventId(ev.id);
    setFormData({
      title: ev.title,
      description: ev.description,
      fullDescription: ev.fullDescription,
      category: ev.category,
      date: ev.date,
      time: ev.time,
      venue: ev.venue,
      department: ev.department,
      registrationDeadline: ev.registrationDeadline,
      totalSeats: ev.totalSeats,
      image: ev.image,
      isPublished: ev.isPublished,
      coordinatorName: ev.coordinator.name,
      coordinatorEmail: ev.coordinator.email,
      coordinatorPhone: ev.coordinator.phone
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;

    const eventPayload = {
      title: formData.title,
      description: formData.description,
      fullDescription: formData.fullDescription || formData.description,
      category: formData.category,
      date: formData.date,
      time: formData.time,
      venue: formData.venue,
      department: formData.department,
      registrationDeadline: formData.registrationDeadline,
      totalSeats: Number(formData.totalSeats),
      image: formData.image,
      isPublished: formData.isPublished,
      coordinator: {
        name: formData.coordinatorName,
        email: formData.coordinatorEmail,
        phone: formData.coordinatorPhone
      }
    };

    if (editingEventId) {
      updateEvent(editingEventId, eventPayload);
    } else {
      addEvent(eventPayload);
    }

    setIsModalOpen(false);
  };

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#10264A]">Event Management</h1>
          <p className="text-sm text-gray-500">Create, edit, publish or remove university events.</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] px-5 py-2.5 rounded-xl font-bold text-sm shadow transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add New Event
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
        <Search className="w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search events by title, department, or category..."
          className="w-full bg-transparent border-none text-sm focus:outline-none"
        />
      </div>

      {/* Events Table / Cards */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#10264A] text-white text-xs uppercase tracking-wider">
                <th className="p-4">Event Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date & Venue</th>
                <th className="p-4">Registrations</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredEvents.map(ev => (
                <tr key={ev.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="p-4 font-bold text-[#10264A] max-w-xs">
                    <div className="truncate">{ev.title}</div>
                    <div className="text-xs text-gray-400 font-normal truncate">{ev.department}</div>
                  </td>
                  <td className="p-4">
                    <span className="bg-gray-100 text-[#10264A] px-2.5 py-1 rounded-lg text-xs font-semibold">
                      {ev.category}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-gray-600">
                    <div className="font-medium">{ev.date}</div>
                    <div className="text-gray-400 truncate max-w-xs">{ev.venue}</div>
                  </td>
                  <td className="p-4 font-semibold">
                    {ev.registeredCount} / {ev.totalSeats}
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      ev.isPublished ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {ev.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEditModal(ev)}
                      className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                      title="Edit Event"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete "${ev.title}"?`)) {
                          deleteEvent(ev.id);
                        }
                      }}
                      className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                      title="Delete Event"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h3 className="text-xl font-bold text-[#10264A]">
                {editingEventId ? 'Edit College Event' : 'Add New College Event'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#10264A]">Event Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="e.g. AI & Robotics Summit 2026"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#10264A]">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as EventCategory })}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  >
                    <option value="Technical">Technical</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Sports">Sports</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Symposium">Symposium</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#10264A]">Department *</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#10264A]">Date *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#10264A]">Time *</label>
                  <input
                    type="text"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#10264A]">Total Seats *</label>
                  <input
                    type="number"
                    value={formData.totalSeats}
                    onChange={(e) => setFormData({ ...formData, totalSeats: Number(e.target.value) })}
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#10264A]">Venue *</label>
                  <input
                    type="text"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase text-[#10264A]">Registration Deadline *</label>
                  <input
                    type="date"
                    value={formData.registrationDeadline}
                    onChange={(e) => setFormData({ ...formData, registrationDeadline: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#10264A]">Banner Image URL *</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#10264A]">Short Description *</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase text-[#10264A]">Full Description *</label>
                <textarea
                  rows={3}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={formData.isPublished}
                  onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                  className="w-4 h-4 text-[#10264A] rounded border-gray-300 focus:ring-[#10264A]"
                />
                <label htmlFor="isPublished" className="text-xs font-bold text-[#10264A]">
                  Publish Event Immediately (Visible on student portal)
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#10264A] rounded-xl font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] rounded-xl font-bold text-xs shadow"
                >
                  {editingEventId ? 'Update Event' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
