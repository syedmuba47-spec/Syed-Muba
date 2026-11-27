import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  Award, 
  ArrowRight, 
  MapPin, 
  Clock, 
  Sparkles, 
  CheckCircle, 
  BookOpen, 
  ShieldCheck, 
  Compass,
  Trophy,
  Flame,
  GraduationCap
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HomePage: React.FC = () => {
  const { events, registrations } = useApp();
  const navigate = useNavigate();

  const publishedEvents = events.filter(e => e.isPublished);
  const featuredEvents = publishedEvents.slice(0, 3);

  const totalStudents = registrations.length + 340; // demo aggregate

  const categories = [
    { name: 'Technical', icon: '💻', count: events.filter(e => e.category === 'Technical').length, desc: 'Hackathons, Coding & Bots' },
    { name: 'Cultural', icon: '🎭', count: events.filter(e => e.category === 'Cultural').length, desc: 'Dance, Music & Arts Fests' },
    { name: 'Sports', icon: '⚽', count: events.filter(e => e.category === 'Sports').length, desc: 'Cricket, Football & Athletics' },
    { name: 'Workshop', icon: '🛠️', count: events.filter(e => e.category === 'Workshop').length, desc: 'Hands-on Technical Labs' },
    { name: 'Symposium', icon: '🔬', count: events.filter(e => e.category === 'Symposium').length, desc: 'Research Papers & Keynotes' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#172033]">
      {/* Hero Section */}
      <section className="relative bg-[#10264A] text-white overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D6AD60_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#D6AD60]/20 border border-[#D6AD60]/40 px-4 py-1.5 rounded-full text-[#D6AD60] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Takshashila University Spring Semester 2026
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              College Event Registration & <span className="text-[#D6AD60]">Management System</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Discover, register, and participate in prestigious technical hackathons, cultural extravaganzas, sports tournaments, and academic symposiums.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/events"
                className="w-full sm:w-auto bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] px-8 py-3.5 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2"
              >
                Explore Events <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/calendar"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3.5 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 text-[#D6AD60]" /> View Event Calendar
              </Link>
            </div>
          </div>

          {/* Quick Statistics Strip */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#D6AD60]">{publishedEvents.length}+</div>
              <div className="text-xs sm:text-sm text-gray-300 mt-1">Active Events</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">{totalStudents}+</div>
              <div className="text-xs sm:text-sm text-gray-300 mt-1">Student Registrations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#D6AD60]">5</div>
              <div className="text-xs sm:text-sm text-gray-300 mt-1">Event Categories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">$25,000</div>
              <div className="text-xs sm:text-sm text-gray-300 mt-1">Prizes & Grants</div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-3 py-1 rounded-md">Categories</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#10264A] mt-2">Explore by Category</h2>
          </div>
          <Link to="/events" className="text-sm font-semibold text-[#10264A] hover:text-[#D6AD60] transition-colors mt-2 md:mt-0 flex items-center gap-1">
            View all categories &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <div 
              key={cat.name}
              onClick={() => navigate(`/events?category=${cat.name}`)}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border border-gray-100 cursor-pointer group hover:-translate-y-1"
            >
              <div className="text-3xl mb-4 p-3 bg-[#F5F7FB] rounded-xl w-fit group-hover:bg-[#10264A] transition-colors">
                {cat.icon}
              </div>
              <h3 className="font-bold text-lg text-[#10264A] group-hover:text-[#D6AD60] transition-colors">{cat.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{cat.desc}</p>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#10264A]">
                <span>{cat.count} Events Available</span>
                <ArrowRight className="w-4 h-4 text-[#D6AD60] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Upcoming Events */}
      <section className="bg-gray-50 py-16 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-3 py-1 rounded-md">Featured</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10264A] mt-2">Upcoming Featured Events</h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 bg-[#10264A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-opacity-90 transition-all mt-4 md:mt-0"
            >
              View All Events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredEvents.map((event) => {
              const availableSeats = event.totalSeats - event.registeredCount;
              return (
                <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#10264A] text-white px-3 py-1 rounded-lg text-xs font-bold shadow">
                      {event.category}
                    </div>
                    <div className="absolute top-3 right-3 bg-[#D6AD60] text-[#10264A] px-3 py-1 rounded-lg text-xs font-bold shadow">
                      {availableSeats > 0 ? `${availableSeats} Seats Left` : 'Sold Out'}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-2">
                        <Calendar className="w-4 h-4 text-[#D6AD60]" />
                        <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        <span>•</span>
                        <Clock className="w-4 h-4 text-[#D6AD60]" />
                        <span className="truncate">{event.time}</span>
                      </div>
                      <h3 className="text-xl font-bold text-[#10264A] mb-2 line-clamp-1">{event.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-4">{event.description}</p>
                      
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
                        <MapPin className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                        <span className="truncate">{event.venue}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <Link 
                        to={`/events/${event.id}`}
                        className="text-sm font-bold text-[#10264A] hover:text-[#D6AD60] transition-colors"
                      >
                        Event Details &rarr;
                      </Link>
                      <Link
                        to={`/register/${event.id}`}
                        className={`px-4 py-2 rounded-xl text-xs font-bold shadow transition-all ${
                          availableSeats > 0 
                            ? 'bg-[#10264A] text-white hover:bg-opacity-90' 
                            : 'bg-gray-200 text-gray-500 pointer-events-none'
                        }`}
                      >
                        {availableSeats > 0 ? 'Register Now' : 'Closed'}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Apex University Events */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-[#10264A] text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10">
            <GraduationCap className="w-96 h-96" />
          </div>
          <div className="max-w-2xl relative z-10 space-y-6">
            <span className="bg-[#D6AD60] text-[#10264A] px-3 py-1 rounded-lg text-xs font-bold uppercase">Takshashila University Platform</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Excellence in Student Engagement & Holistic Growth
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Our Event Registration System is designed to streamline participation across all departments. From tracking real-time seat availability to instant confirmation IDs and admin analytics, we ensure a world-class collegiate experience.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#D6AD60] flex-shrink-0" />
                <span className="text-sm font-medium">Instant Digital Registration</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#D6AD60] flex-shrink-0" />
                <span className="text-sm font-medium">Interactive Monthly Calendar</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#D6AD60] flex-shrink-0" />
                <span className="text-sm font-medium">Automated Notifications & Updates</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#D6AD60] flex-shrink-0" />
                <span className="text-sm font-medium">Secure Admin & Participant Portal</span>
              </div>
            </div>
            <div className="pt-4">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 bg-[#D6AD60] text-[#10264A] px-6 py-3 rounded-xl font-bold text-sm shadow hover:bg-[#c59c50] transition-colors"
              >
                Explore All Upcoming Events <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
