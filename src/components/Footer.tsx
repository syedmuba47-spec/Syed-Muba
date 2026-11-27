import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, Globe, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#10264A] text-white border-t border-white/10">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D6AD60] flex items-center justify-center text-[#10264A]">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="font-bold text-lg tracking-tight">TAKSHASHILA UNIVERSITY</span>
                <span className="block text-xs text-[#D6AD60]">Event Registration System</span>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Empowering students and faculty with a seamless, professional platform to discover, register, and organize university events, symposiums, and cultural fests.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D6AD60] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home Page</Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-white transition-colors">Explore All Events</Link>
              </li>
              <li>
                <Link to="/calendar" className="hover:text-white transition-colors">Event Calendar</Link>
              </li>
              <li>
                <Link to="/my-registrations" className="hover:text-white transition-colors">My Registrations</Link>
              </li>
              <li>
                <Link to="/notifications" className="hover:text-white transition-colors">Notification Centre</Link>
              </li>
            </ul>
          </div>

          {/* Event Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D6AD60] mb-4">Categories</h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/events?category=Technical" className="hover:text-white transition-colors">Technical Hackathons & Bots</Link>
              </li>
              <li>
                <Link to="/events?category=Cultural" className="hover:text-white transition-colors">Cultural & Arts Fests</Link>
              </li>
              <li>
                <Link to="/events?category=Sports" className="hover:text-white transition-colors">Sports Tournaments</Link>
              </li>
              <li>
                <Link to="/events?category=Workshop" className="hover:text-white transition-colors">Masterclasses & Workshops</Link>
              </li>
              <li>
                <Link to="/events?category=Symposium" className="hover:text-white transition-colors">Academic Symposiums</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D6AD60] mb-4">University Contact</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D6AD60] flex-shrink-0 mt-1" />
                <span>Takshashila University Campus, University Avenue, Techno City, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                <span>+1 (800) 555-TAKS (8257)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                <span>events@takshashila.edu</span>
              </li>
              <li className="pt-2">
                <Link 
                  to="/admin/login" 
                  className="inline-flex items-center gap-2 text-xs bg-white/10 hover:bg-white/20 text-[#D6AD60] px-3 py-2 rounded-lg font-medium transition-colors border border-[#D6AD60]/30"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Administrator Portal Login</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Takshashila University Event Registration System. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Student Support</span>
            <span className="hover:text-white cursor-pointer">Campus Map</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
