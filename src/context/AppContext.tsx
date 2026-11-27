import React, { createContext, useContext, useState, useEffect } from 'react';
import { CollegeEvent, Registration, NotificationItem, Announcement } from '../types';
import { INITIAL_EVENTS, INITIAL_REGISTRATIONS, INITIAL_NOTIFICATIONS, INITIAL_ANNOUNCEMENTS } from '../data/mockData';

interface AppContextType {
  events: CollegeEvent[];
  registrations: Registration[];
  notifications: NotificationItem[];
  announcements: Announcement[];
  isAdminLoggedIn: boolean;
  adminEmail: string;
  loginAdmin: (email: string) => void;
  logoutAdmin: () => void;
  addEvent: (event: Omit<CollegeEvent, 'id' | 'registeredCount'>) => void;
  updateEvent: (id: string, event: Partial<CollegeEvent>) => void;
  deleteEvent: (id: string) => void;
  addRegistration: (reg: Omit<Registration, 'id' | 'registrationDate' | 'status'>) => Registration;
  cancelRegistration: (id: string) => void;
  deleteRegistration: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  sendAnnouncement: (ann: Omit<Announcement, 'id' | 'sentDate' | 'deliveryStatus' | 'readCount' | 'totalRecipients'>) => void;
  resetToDefault: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<CollegeEvent[]>(() => {
    const saved = localStorage.getItem('apex_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = localStorage.getItem('apex_registrations');
    return saved ? JSON.parse(saved) : INITIAL_REGISTRATIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('apex_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('apex_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('apex_admin_logged_in') === 'true';
  });

  const [adminEmail, setAdminEmail] = useState<string>(() => {
    return localStorage.getItem('apex_admin_email') || 'admin@apex.edu';
  });

  useEffect(() => {
    localStorage.setItem('apex_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('apex_registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('apex_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('apex_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('apex_admin_logged_in', isAdminLoggedIn ? 'true' : 'false');
    localStorage.setItem('apex_admin_email', adminEmail);
  }, [isAdminLoggedIn, adminEmail]);

  const loginAdmin = (email: string) => {
    setIsAdminLoggedIn(true);
    setAdminEmail(email);
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
  };

  const addEvent = (eventData: Omit<CollegeEvent, 'id' | 'registeredCount'>) => {
    const newEvent: CollegeEvent = {
      ...eventData,
      id: `ev-${Date.now()}`,
      registeredCount: 0,
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  const updateEvent = (id: string, updatedFields: Partial<CollegeEvent>) => {
    setEvents(prev => prev.map(ev => ev.id === id ? { ...ev, ...updatedFields } : ev));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(ev => ev.id !== id));
  };

  const addRegistration = (regData: Omit<Registration, 'id' | 'registrationDate' | 'status'>) => {
    const existing = registrations.find(
      r => r.registerNumber.trim().toLowerCase() === regData.registerNumber.trim().toLowerCase() && 
           r.eventId === regData.eventId && 
           r.status === 'Confirmed'
    );
    if (existing) {
      throw new Error('This register number is already registered for this event!');
    }

    const id = `REG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReg: Registration = {
      ...regData,
      id,
      registrationDate: new Date().toISOString(),
      status: 'Confirmed',
    };

    setRegistrations(prev => [newReg, ...prev]);

    // Increment registered count in event
    setEvents(prev => prev.map(ev => {
      if (ev.id === regData.eventId) {
        return { ...ev, registeredCount: ev.registeredCount + 1 };
      }
      return ev;
    }));

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Registration Confirmed!',
      message: `Your registration for ${regData.eventTitle} (ID: ${id}) has been successfully confirmed.`,
      type: 'confirmation',
      date: new Date().toISOString(),
      read: false,
      link: '/my-registrations'
    };
    setNotifications(prev => [newNotif, ...prev]);

    return newReg;
  };

  const cancelRegistration = (id: string) => {
    const reg = registrations.find(r => r.id === id);
    if (!reg) return;

    setRegistrations(prev => prev.map(r => r.id === id ? { ...r, status: 'Cancelled' } : r));

    // Decrement registered count in event
    setEvents(prev => prev.map(ev => {
      if (ev.id === reg.eventId) {
        return { ...ev, registeredCount: Math.max(0, ev.registeredCount - 1) };
      }
      return ev;
    }));

    // Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'Registration Cancelled',
      message: `Your registration for ${regDataTitleHelper(reg.eventTitle)} (ID: ${id}) was cancelled.`,
      type: 'update',
      date: new Date().toISOString(),
      read: false,
      link: '/my-registrations'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const regDataTitleHelper = (title: string) => title;

  const deleteRegistration = (id: string) => {
    const reg = registrations.find(r => r.id === id);
    if (reg) {
      setEvents(prev => prev.map(ev => {
        if (ev.id === reg.eventId && reg.status === 'Confirmed') {
          return { ...ev, registeredCount: Math.max(0, ev.registeredCount - 1) };
        }
        return ev;
      }));
    }
    setRegistrations(prev => prev.filter(r => r.id !== id));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const sendAnnouncement = (annData: Omit<Announcement, 'id' | 'sentDate' | 'deliveryStatus' | 'readCount' | 'totalRecipients'>) => {
    const matchingEvent = events.find(e => e.id === annData.eventId);
    const count = matchingEvent ? matchingEvent.registeredCount : registrations.length;

    const newAnn: Announcement = {
      ...annData,
      id: `ann-${Date.now()}`,
      sentDate: new Date().toISOString(),
      deliveryStatus: 'Sent',
      readCount: 0,
      totalRecipients: count || 50
    };

    setAnnouncements(prev => [newAnn, ...prev]);

    // Also push in-app notification if channel.inApp is true
    if (annData.channels.inApp) {
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: annData.title,
        message: annData.message,
        type: 'announcement',
        date: new Date().toISOString(),
        read: false,
        link: annData.eventId ? `/events/${annData.eventId}` : '/events'
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  const resetToDefault = () => {
    setEvents(INITIAL_EVENTS);
    setRegistrations(INITIAL_REGISTRATIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    localStorage.removeItem('apex_events');
    localStorage.removeItem('apex_registrations');
    localStorage.removeItem('apex_notifications');
    localStorage.removeItem('apex_announcements');
  };

  return (
    <AppContext.Provider value={{
      events,
      registrations,
      notifications,
      announcements,
      isAdminLoggedIn,
      adminEmail,
      loginAdmin,
      logoutAdmin,
      addEvent,
      updateEvent,
      deleteEvent,
      addRegistration,
      cancelRegistration,
      deleteRegistration,
      markNotificationRead,
      markAllNotificationsRead,
      sendAnnouncement,
      resetToDefault
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
