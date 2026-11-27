import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Building2, 
  Users, 
  Tag, 
  ArrowLeft, 
  CheckCircle2, 
  Mail, 
  Phone, 
  UserCircle,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EventDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { events } = useApp();
  const navigate = useNavigate();

  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] py-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#10264A]">Event Not Found</h2>
          <p className="text-sm text-gray-600 mt-2">The event you are looking for does not exist or has been removed.</p>
          <button
            onClick={() => navigate('/events')}
            className="mt-6 bg-[#10264A] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  const availableSeats = event.totalSeats - event.registeredCount;
  const isSoldOut = availableSeats <= 0;
  const isDeadlinePassed = new Date(event.registrationDeadline) < new Date();

  return (
    <div className="min-h-screen bg-[#F5F7FB] py-10 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Back Link */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#10264A] hover:text-[#D6AD60] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Events
        </button>

        {/* Large Banner Image */}
        <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden shadow-lg mb-8">
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="bg-[#D6AD60] text-[#10264A] px-3 py-1 rounded-lg text-xs font-bold uppercase">
                {event.category}
              </span>
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-medium">
                {availableSeats > 0 ? `${availableSeats} Seats Available` : 'Sold Out'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{event.title}</h1>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#10264A] mb-3">About This Event</h2>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {event.fullDescription}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <h3 className="text-lg font-bold text-[#10264A] mb-4">Event Schedule & Logistics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                    <Calendar className="w-5 h-5 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-gray-500 block font-medium">Date</span>
                      <span className="text-sm font-bold text-[#10264A]">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                    <Clock className="w-5 h-5 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-gray-500 block font-medium">Time</span>
                      <span className="text-sm font-bold text-[#10264A]">{event.time}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                    <MapPin className="w-5 h-5 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-gray-500 block font-medium">Venue</span>
                      <span className="text-sm font-bold text-[#10264A]">{event.venue}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                    <Building2 className="w-5 h-5 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs text-gray-500 block font-medium">Department</span>
                      <span className="text-sm font-bold text-[#10264A]">{event.department}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Faculty Coordinator */}
              <div className="border-t border-gray-100 pt-6">
                <h3 className="text-lg font-bold text-[#10264A] mb-4">Faculty Coordinator</h3>
                <div className="flex items-center gap-4 p-4 bg-[#10264A]/5 rounded-xl border border-[#10264A]/10">
                  <div className="w-12 h-12 rounded-full bg-[#10264A] text-[#D6AD60] flex items-center justify-center font-bold text-lg">
                    {event.coordinator.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#10264A]">{event.coordinator.name}</h4>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 mt-1">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-[#D6AD60]" /> {event.coordinator.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-[#D6AD60]" /> {event.coordinator.phone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar Registration Box */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24 space-y-6">
              <div className="text-center pb-4 border-b border-gray-100">
                <span className="text-xs font-bold text-gray-500 uppercase">Registration Status</span>
                <div className="text-3xl font-extrabold text-[#10264A] mt-1">
                  {isSoldOut ? 'Sold Out' : `${availableSeats} Seats Left`}
                </div>
                <p className="text-xs text-gray-500 mt-1">Out of {event.totalSeats} total capacity</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Registration Deadline</span>
                  <span className="font-semibold text-[#10264A]">{new Date(event.registrationDeadline).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Registration Fee</span>
                  <span className="font-semibold text-green-600">Free (Apex Students)</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-500">Certificate</span>
                  <span className="font-semibold text-[#10264A]">Included</span>
                </div>
              </div>

              {isDeadlinePassed ? (
                <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-semibold text-center">
                  Registration deadline has passed.
                </div>
              ) : isSoldOut ? (
                <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-semibold text-center">
                  All seats have been filled.
                </div>
              ) : (
                <Link
                  to={`/register/${event.id}`}
                  className="w-full bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] py-3.5 rounded-xl font-bold text-center block shadow-md transition-all"
                >
                  Register Now &rarr;
                </Link>
              )}

              <div className="text-center">
                <span className="text-[11px] text-gray-400">
                  Instant confirmation ID generated upon submission.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
