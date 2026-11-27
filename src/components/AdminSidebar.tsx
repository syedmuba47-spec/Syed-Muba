import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  Calendar, 
  BellRing, 
  MessageSquareText, 
  Settings, 
  LogOut, 
  Home, 
  ShieldCheck,
  ChevronRight,
  HardDrive
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminSidebar: React.FC = () => {
  const { logoutAdmin, adminEmail } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Events Management', path: '/admin/events', icon: CalendarDays },
    { name: 'Participants & Registrations', path: '/admin/registrations', icon: Users },
    { name: 'Event Calendar', path: '/admin/calendar', icon: Calendar },
    { name: 'Notification Centre', path: '/admin/notifications', icon: BellRing },
    { name: 'Message Centre', path: '/admin/messages', icon: MessageSquareText },
    { name: 'Google Drive Files', path: '/admin/drive', icon: HardDrive },
    { name: 'Settings & Demo Data', path: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#10264A] text-white flex flex-col min-h-screen shadow-xl flex-shrink-0">
      {/* Admin Header */}
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D6AD60] flex items-center justify-center text-[#10264A]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-sm tracking-wide text-white">ADMIN PORTAL</div>
            <div className="text-xs text-[#D6AD60] font-medium">Takshashila University</div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-white/10 text-xs text-gray-300 truncate">
          Logged in as: <span className="text-white font-medium block truncate">{adminEmail}</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
          Management
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                active 
                  ? 'bg-[#D6AD60] text-[#10264A] font-semibold shadow-md' 
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${active ? 'text-[#10264A]' : 'text-[#D6AD60]'}`} />
                <span>{item.name}</span>
              </div>
              {active && <ChevronRight className="w-4 h-4" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Home className="w-5 h-5 text-gray-400" />
          <span>Back to Website</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-300 hover:bg-red-500/20 hover:text-red-200 transition-colors"
        >
          <LogOut className="w-5 h-5 text-red-400" />
          <span>Logout Admin</span>
        </button>
      </div>
    </aside>
  );
};
