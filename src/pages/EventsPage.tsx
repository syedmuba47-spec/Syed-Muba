import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  ArrowRight, 
  Sparkles,
  Building2,
  Tag
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCategory } from '../types';

export const EventsPage: React.FC = () => {
  const { events } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const selectedCategory = searchParams.get('category') || 'All';
  const [searchQuery, setSearchQuery] = useState('');

  const categories: (EventCategory | 'All')[] = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop', 'Symposium'];

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      if (!event.isPublished) return false;
      
      const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            event.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            event.venue.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [events, selectedCategory, searchQuery]);

  const handleCategoryChange = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] py-10 px-4">
      <div className="container mx-auto">
        {/* Header Title */}
        <div className="mb-8 text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-3 py-1 rounded-md">
            Apex Events Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10264A]">
            Discover & Register for College Events
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Browse through technical hackathons, cultural extravaganzas, sports leagues, and academic symposiums.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-8 max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by event title, department, venue..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#10264A] text-white shadow'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="container mx-auto max-w-6xl">
          {filteredEvents.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm max-w-lg mx-auto">
              <Sparkles className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[#10264A]">No Events Found</h3>
              <p className="text-sm text-gray-500 mt-1">
                No events match your current filter or search query. Try resetting filters.
              </p>
              <button
                onClick={() => { setSearchQuery(''); handleCategoryChange('All'); }}
                className="mt-4 bg-[#10264A] text-white px-5 py-2 rounded-xl text-xs font-bold shadow"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => {
                const availableSeats = event.totalSeats - event.registeredCount;
                const isSoldOut = availableSeats <= 0;

                return (
                  <div 
                    key={event.id} 
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Image header */}
                      <div className="relative h-52 overflow-hidden bg-gray-100">
                        <img 
                          src={event.image} 
                          alt={event.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-[#10264A] text-white px-3 py-1 rounded-lg text-xs font-bold shadow flex items-center gap-1.5">
                          <Tag className="w-3 h-3 text-[#D6AD60]" />
                          {event.category}
                        </div>
                        <div className={`absolute top-3 right-3 px-3 py-1 rounded-lg text-xs font-bold shadow ${
                          isSoldOut ? 'bg-red-500 text-white' : 'bg-[#D6AD60] text-[#10264A]'
                        }`}>
                          {isSoldOut ? 'Sold Out' : `${availableSeats} Seats Left`}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-3">
                        <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#D6AD60]" />
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1 truncate">
                            <Clock className="w-3.5 h-3.5 text-[#D6AD60]" />
                            {event.time}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-[#10264A] line-clamp-1 group-hover:text-[#D6AD60] transition-colors">
                          {event.title}
                        </h3>

                        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                          {event.description}
                        </p>

                        <div className="space-y-1.5 pt-2 text-xs text-gray-500">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                            <span className="truncate">{event.venue}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                            <span className="truncate">{event.department}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 pt-0 border-t border-gray-100 flex items-center justify-between mt-4">
                      <Link 
                        to={`/events/${event.id}`}
                        className="text-xs font-bold text-[#10264A] hover:text-[#D6AD60] transition-colors"
                      >
                        View Details &rarr;
                      </Link>

                      <Link
                        to={`/register/${event.id}`}
                        className={`px-4 py-2 rounded-xl text-xs font-bold shadow transition-all ${
                          !isSoldOut 
                            ? 'bg-[#10264A] text-white hover:bg-opacity-90' 
                            : 'bg-gray-200 text-gray-400 pointer-events-none'
                        }`}
                      >
                        {!isSoldOut ? 'Register Now' : 'Closed'}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
