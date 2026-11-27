import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  GraduationCap, 
  Calendar, 
  Ticket, 
  Bell, 
  UserCircle, 
  ShieldCheck, 
  Menu, 
  X,
  Search,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead, isAdminLoggedIn } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = notifications.filter(n => !n.read).length;

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#10264A] text-white shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-[#D6AD60] text-[#10264A] px-4 py-1.5 text-xs md:text-sm font-medium flex justify-between items-center">
        <div className="container mx-auto flex justify-between items-center">
          <span className="flex items-center gap-2 truncate">
            <span className="bg-[#10264A] text-white px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider">Notice</span>
            Takshashila University Annual Spring Fest Registrations are now LIVE! Secure your spot before deadlines.
          </span>
          <div className="hidden md:flex items-center gap-4 text-xs font-semibold">
            <Link to="/events" className="hover:underline">Explore Events &rarr;</Link>
            <Link to="/admin/login" className="hover:underline flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo and Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#D6AD60] flex items-center justify-center text-[#10264A] shadow-lg group-hover:scale-105 transition-transform">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-lg md:text-xl tracking-tight text-white flex items-center gap-2">
              TAKSHASHILA UNIVERSITY
            </div>
            <div className="text-xs text-[#D6AD60] font-medium tracking-wide">
              Event Registration System
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          <Link 
            to="/" 
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/') ? 'bg-white/15 text-[#D6AD60]' : 'text-gray-200 hover:bg-white/10 hover:text-white'}`}
          >
            Home
          </Link>
          <Link 
            to="/events" 
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/events') ? 'bg-white/15 text-[#D6AD60]' : 'text-gray-200 hover:bg-white/10 hover:text-white'}`}
          >
            Events
          </Link>
          <Link 
            to="/register" 
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/register') ? 'bg-white/15 text-[#D6AD60]' : 'text-gray-200 hover:bg-white/10 hover:text-white'}`}
          >
            Registration
          </Link>
          <Link 
            to="/calendar" 
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/calendar') ? 'bg-white/15 text-[#D6AD60]' : 'text-gray-200 hover:bg-white/10 hover:text-white'}`}
          >
            Calendar
          </Link>
          <Link 
            to="/my-registrations" 
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/my-registrations') ? 'bg-white/15 text-[#D6AD60]' : 'text-gray-200 hover:bg-white/10 hover:text-white'}`}
          >
            My Registrations
          </Link>
          <Link 
            to="/drive" 
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/drive') ? 'bg-white/15 text-[#D6AD60]' : 'text-gray-200 hover:bg-white/10 hover:text-white'}`}
          >
            Google Drive
          </Link>
        </nav>

        {/* Right Actions: Notifications & Login / Dashboard */}
        <div className="flex items-center gap-3">
          {/* Notifications Dropdown Toggle */}
          <div className="relative">
            <button 
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-full hover:bg-white/10 transition-colors text-gray-200 hover:text-white focus:outline-none"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Panel */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white text-[#172033] rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 bg-[#10264A] text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#D6AD60]" />
                    <span className="font-semibold text-sm">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllNotificationsRead}
                        className="text-xs text-[#D6AD60] hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                    <button 
                      onClick={() => setNotificationsOpen(false)}
                      className="text-gray-300 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-gray-500 text-sm">
                      No notifications right now.
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div 
                        key={notif.id}
                        onClick={() => {
                          markNotificationRead(notif.id);
                          if (notif.link) {
                            navigate(notif.link);
                            setNotificationsOpen(false);
                          }
                        }}
                        className={`p-3.5 hover:bg-gray-50 transition-colors cursor-pointer flex gap-3 ${!notif.read ? 'bg-blue-50/50' : ''}`}
                      >
                        <div className="flex-shrink-0 pt-0.5">
                          {!notif.read ? (
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 block" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-[#10264A] truncate">{notif.title}</p>
                          <p className="text-xs text-gray-600 mt-0.5 line-clamp-2">{notif.message}</p>
                          <span className="text-[10px] text-gray-400 mt-1 block">
                            {new Date(notif.date).toLocaleDateString()} {new Date(notif.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-2.5 bg-gray-50 text-center border-t border-gray-100">
                  <Link 
                    to="/notifications" 
                    onClick={() => setNotificationsOpen(false)}
                    className="text-xs font-medium text-[#10264A] hover:underline"
                  >
                    View All Notifications &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Admin / Student Portal Button */}
          {isAdminLoggedIn ? (
            <Link 
              to="/admin/dashboard"
              className="hidden sm:flex items-center gap-2 bg-[#D6AD60] text-[#10264A] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shadow hover:bg-[#c59c50] transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </Link>
          ) : (
            <Link 
              to="/admin/login"
              className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors border border-white/20"
            >
              <UserCircle className="w-4 h-4 text-[#D6AD60]" />
              <span>Login</span>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 text-gray-200 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#10264A] border-t border-white/10 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-200">
          <Link 
            to="/" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-200 hover:bg-white/10 hover:text-white"
          >
            Home
          </Link>
          <Link 
            to="/events" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-200 hover:bg-white/10 hover:text-white"
          >
            Events
          </Link>
          <Link 
            to="/register" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-200 hover:bg-white/10 hover:text-white"
          >
            Registration
          </Link>
          <Link 
            to="/calendar" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-200 hover:bg-white/10 hover:text-white"
          >
            Event Calendar
          </Link>
          <Link 
            to="/my-registrations" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-200 hover:bg-white/10 hover:text-white"
          >
            My Registrations
          </Link>
          <Link 
            to="/notifications" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-200 hover:bg-white/10 hover:text-white"
          >
            Notification Centre
          </Link>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            {isAdminLoggedIn ? (
              <Link 
                to="/admin/dashboard" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-[#D6AD60] text-[#10264A] px-4 py-2.5 rounded-xl text-sm font-bold shadow"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </Link>
            ) : (
              <Link 
                to="/admin/login" 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-white/15 text-white px-4 py-2.5 rounded-xl text-sm font-medium"
              >
                <UserCircle className="w-4 h-4 text-[#D6AD60]" />
                <span>Admin / Student Login</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
