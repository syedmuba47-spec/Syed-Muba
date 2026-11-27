export type EventCategory = 'Technical' | 'Cultural' | 'Sports' | 'Workshop' | 'Symposium';

export interface CollegeEvent {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  time: string;
  venue: string;
  department: string;
  registrationDeadline: string; // YYYY-MM-DD
  totalSeats: number;
  registeredCount: number;
  image: string;
  isPublished: boolean;
  coordinator: {
    name: string;
    email: string;
    phone: string;
  };
}

export interface Registration {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  fullName: string;
  registerNumber: string;
  department: string;
  yearOfStudy: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'Post Graduate';
  email: string;
  mobile: string;
  gender: 'Male' | 'Female' | 'Other';
  collegeName: string;
  registrationDate: string; // ISO string
  status: 'Confirmed' | 'Waitlisted' | 'Cancelled';
  paymentStatus: 'Free' | 'Paid';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'confirmation' | 'reminder' | 'update' | 'venue' | 'postponed' | 'announcement';
  date: string;
  read: boolean;
  link?: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  eventId?: string;
  eventTitle?: string;
  targetAudience: 'All' | 'Event Participants';
  channels: {
    inApp: boolean;
    email: boolean;
    whatsapp: boolean;
  };
  sentDate: string;
  deliveryStatus: 'Sent' | 'Scheduled';
  readCount: number;
  totalRecipients: number;
}

export interface AdminUser {
  email: string;
  name: string;
  role: 'Super Admin' | 'Event Coordinator';
}
