import { CollegeEvent, Registration, NotificationItem, Announcement } from '../types';

export const INITIAL_EVENTS: CollegeEvent[] = [
  {
    id: 'ev-1',
    title: 'Takshashila National Hackathon 2026',
    description: 'A 24-hour intense coding challenge to build innovative AI & Web solutions for real-world problems.',
    fullDescription: 'Join the premier 24-hour national hackathon at Takshashila University. Bring your laptops, creativity, and teamwork to build cutting-edge software solutions. Mentors from top tech companies will guide participants throughout the night. Exciting cash prizes worth $10,000, internship opportunities, and swags await the winners!',
    category: 'Technical',
    date: '2026-04-15',
    time: '09:00 AM - 09:00 AM (Next Day)',
    venue: 'Main Auditorium & Innovation Lab',
    department: 'Department of Computer Science & Engineering',
    registrationDeadline: '2026-04-10',
    totalSeats: 250,
    registeredCount: 184,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
    coordinator: {
      name: 'Dr. Alan Turing',
      email: 'alan.turing@takshashila.edu',
      phone: '+1 (555) 019-2834'
    }
  },
  {
    id: 'ev-2',
    title: 'Rhythms Inter-College Cultural Fest',
    description: 'Showcase your talent in classical dance, Western vocals, battle of the bands, and dramatic arts.',
    fullDescription: 'Rhythms is Takshashila University’s flagship annual cultural extravaganza. With over 20+ events spanning music, dance, fashion show, street play, and fine arts, it brings together creative minds from over 50 universities across the country. Celebrity judges and grand gala night included.',
    category: 'Cultural',
    date: '2026-04-20',
    time: '10:00 AM Onwards',
    venue: 'University Open Air Theatre',
    department: 'Cultural Affairs Committee',
    registrationDeadline: '2026-04-14',
    totalSeats: 500,
    registeredCount: 420,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
    coordinator: {
      name: 'Prof. Maya Angelou',
      email: 'maya.angelou@takshashila.edu',
      phone: '+1 (555) 028-4912'
    }
  },
  {
    id: 'ev-3',
    title: 'Takshashila Inter-University Robotics Championship',
    description: 'Battle of bots! Compete in line follower, obstacle race, robot soccer, and death-match combat.',
    fullDescription: 'Test your mechanical and embedded systems prowess in our annual robotics championship. Specially designed arenas with obstacles and challenge zones. Open to undergraduate and graduate engineering students.',
    category: 'Technical',
    date: '2026-04-25',
    time: '09:30 AM - 05:00 PM',
    venue: 'Mechatronics Arena, Block C',
    department: 'Department of Mechanical & Robotics Engineering',
    registrationDeadline: '2026-04-20',
    totalSeats: 120,
    registeredCount: 95,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
    coordinator: {
      name: 'Dr. Nikola Tesla',
      email: 'nikola.tesla@takshashila.edu',
      phone: '+1 (555) 039-5821'
    }
  },
  {
    id: 'ev-4',
    title: 'National Symposium on Quantum Computing',
    description: 'Keynote lectures, paper presentations, and panel discussions on the future of quantum supremacy.',
    fullDescription: 'An academic symposium gathering researchers, scientists, and students to discuss quantum algorithms, cryptography, and hardware developments. Students can present research papers or attend masterclasses.',
    category: 'Symposium',
    date: '2026-05-02',
    time: '10:00 AM - 04:30 PM',
    venue: 'Senate Hall, Administrative Block',
    department: 'Department of Physics & Computer Science',
    registrationDeadline: '2026-04-26',
    totalSeats: 150,
    registeredCount: 110,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
    coordinator: {
      name: 'Dr. Richard Feynman',
      email: 'richard.feynman@takshashila.edu',
      phone: '+1 (555) 048-2931'
    }
  },
  {
    id: 'ev-5',
    title: 'Takshashila Premier League (TPL) Cricket & Football',
    description: 'Inter-departmental and inter-college sports tournament featuring T20 cricket and 7-a-side football.',
    fullDescription: 'Get ready for adrenaline-pumping athletic competition. Floodlight matches, professional umpiring, trophies, and exciting prizes for champions and runners-up.',
    category: 'Sports',
    date: '2026-05-08',
    time: '07:00 AM - 06:00 PM',
    venue: 'University Sports Complex & Stadium',
    department: 'Department of Physical Education',
    registrationDeadline: '2026-05-01',
    totalSeats: 300,
    registeredCount: 260,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
    coordinator: {
      name: 'Coach Vince Lombardi',
      email: 'vince.lombardi@takshashila.edu',
      phone: '+1 (555) 059-3829'
    }
  },
  {
    id: 'ev-6',
    title: 'Masterclass: GenAI & Full Stack Architecture',
    description: 'Hands-on practical workshop on building scalable web apps using React, Node.js, and Gemini APIs.',
    fullDescription: 'A deep-dive workshop led by industry experts. Learn how to architect modern cloud-native web applications, integrate generative AI models securely, and deploy production-ready code.',
    category: 'Workshop',
    date: '2026-05-14',
    time: '11:00 AM - 04:00 PM',
    venue: 'Computer Lab 4, Tech Block',
    department: 'Department of Information Technology',
    registrationDeadline: '2026-05-10',
    totalSeats: 80,
    registeredCount: 78,
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
    coordinator: {
      name: 'Prof. Ada Lovelace',
      email: 'ada.lovelace@takshashila.edu',
      phone: '+1 (555) 069-4920'
    }
  }
];

export const INITIAL_REGISTRATIONS: Registration[] = [
  {
    id: 'REG-2026-8921',
    eventId: 'ev-1',
    eventTitle: 'Takshashila National Hackathon 2026',
    eventDate: '2026-04-15',
    fullName: 'Syed Mubarish',
    registerNumber: 'TAKS20261042',
    department: 'Computer Science & Engineering',
    yearOfStudy: '3rd Year',
    email: 'syed@student.takshashila.edu',
    mobile: '+1 (555) 234-5678',
    gender: 'Male',
    collegeName: 'Takshashila University',
    registrationDate: '2026-03-01T10:30:00Z',
    status: 'Confirmed',
    paymentStatus: 'Free'
  },
  {
    id: 'REG-2026-8922',
    eventId: 'ev-2',
    eventTitle: 'Rhythms Inter-College Cultural Fest',
    eventDate: '2026-04-20',
    fullName: 'Arun Kumar',
    registerNumber: 'TAKS20262089',
    department: 'Electronics & Communication',
    yearOfStudy: '2nd Year',
    email: 'arun@student.takshashila.edu',
    mobile: '+1 (555) 345-6789',
    gender: 'Male',
    collegeName: 'Takshashila University',
    registrationDate: '2026-03-02T14:15:00Z',
    status: 'Confirmed',
    paymentStatus: 'Free'
  },
  {
    id: 'REG-2026-8923',
    eventId: 'ev-5',
    eventTitle: 'Takshashila Premier League (TPL) Cricket & Football',
    eventDate: '2026-05-08',
    fullName: 'Karthik Raja',
    registerNumber: 'TAKS20263102',
    department: 'Mechanical Engineering',
    yearOfStudy: '4th Year',
    email: 'karthik@student.takshashila.edu',
    mobile: '+1 (555) 456-7890',
    gender: 'Male',
    collegeName: 'Takshashila University',
    registrationDate: '2026-03-03T09:20:00Z',
    status: 'Confirmed',
    paymentStatus: 'Free'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Registration Confirmed!',
    message: 'Your registration for Takshashila National Hackathon 2026 (ID: REG-2026-8921) has been successfully confirmed.',
    type: 'confirmation',
    date: '2026-03-01T10:30:00Z',
    read: false,
    link: '/my-registrations'
  },
  {
    id: 'notif-2',
    title: 'Upcoming Event Reminder',
    message: 'Takshashila National Hackathon 2026 starts in 3 weeks. Check your team details and submission guidelines.',
    type: 'reminder',
    date: '2026-03-25T08:00:00Z',
    read: false,
    link: '/events/ev-1'
  },
  {
    id: 'notif-3',
    title: 'Venue Update Notice',
    message: 'Rhythms Cultural Fest venue has been updated to University Open Air Theatre for better seating capacity.',
    type: 'venue',
    date: '2026-03-20T11:15:00Z',
    read: true,
    link: '/events/ev-2'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Hackathon Problem Statements Released!',
    message: 'All registered participants of Takshashila National Hackathon 2026 can now download the problem statements from their dashboard portal.',
    eventId: 'ev-1',
    eventTitle: 'Takshashila National Hackathon 2026',
    targetAudience: 'Event Participants',
    channels: {
      inApp: true,
      email: true,
      whatsapp: false
    },
    sentDate: '2026-03-26T12:00:00Z',
    deliveryStatus: 'Sent',
    readCount: 142,
    totalRecipients: 184
  },
  {
    id: 'ann-2',
    title: 'General Guidelines for Cultural Fest Auditions',
    message: 'Dance and music auditions for Rhythms Fest will take place in the Student Activity Center starting next Monday.',
    eventId: 'ev-2',
    eventTitle: 'Rhythms Inter-College Cultural Fest',
    targetAudience: 'Event Participants',
    channels: {
      inApp: true,
      email: true,
      whatsapp: true
    },
    sentDate: '2026-03-24T15:30:00Z',
    deliveryStatus: 'Sent',
    readCount: 380,
    totalRecipients: 420
  }
];
