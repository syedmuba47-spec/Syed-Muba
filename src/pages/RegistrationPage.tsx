import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  User, 
  Hash, 
  Building2, 
  GraduationCap, 
  Mail, 
  Phone, 
  CheckCircle2, 
  ArrowLeft, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { Registration } from '../types';

export const RegistrationPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const { events, addRegistration } = useApp();
  const navigate = useNavigate();

  const selectedEvent = events.find(e => e.id === eventId);

  const [formData, setFormData] = useState({
    eventId: eventId || (events[0] ? events[0].id : ''),
    fullName: 'Syed Mubarish',
    registerNumber: 'TAKS20269981',
    department: 'Computer Science & Engineering',
    yearOfStudy: '3rd Year' as Registration['yearOfStudy'],
    email: 'syed@student.takshashila.edu',
    mobile: '+1 (555) 987-6543',
    gender: 'Female' as Registration['gender'],
    collegeName: 'Takshashila University'
  });

  useEffect(() => {
    if (eventId) {
      setFormData(prev => ({ ...prev, eventId }));
    } else if (events.length > 0 && !formData.eventId) {
      setFormData(prev => ({ ...prev, eventId: events[0].id }));
    }
  }, [eventId, events]);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [successRegistration, setSuccessRegistration] = useState<Registration | null>(null);

  const departments = [
    'Computer Science & Engineering',
    'Electronics & Communication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Information Technology',
    'Artificial Intelligence & Data Science',
    'Business Administration',
    'Biotechnology'
  ];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.registerNumber.trim()) newErrors.registerNumber = 'Register number is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Valid email is required';
    if (!formData.mobile.trim() || formData.mobile.length < 8) newErrors.mobile = 'Valid mobile number is required';
    if (!formData.collegeName.trim()) newErrors.collegeName = 'College name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const eventToRegister = events.find(ev => ev.id === formData.eventId);
    if (!eventToRegister) return;

    try {
      const newReg = addRegistration({
        eventId: eventToRegister.id,
        eventTitle: eventToRegister.title,
        eventDate: eventToRegister.date,
        fullName: formData.fullName,
        registerNumber: formData.registerNumber,
        department: formData.department,
        yearOfStudy: formData.yearOfStudy,
        email: formData.email,
        mobile: formData.mobile,
        gender: formData.gender,
        collegeName: formData.collegeName,
        paymentStatus: 'Free'
      });

      setSuccessRegistration(newReg);

      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err: any) {
      setErrors(prev => ({ ...prev, submit: err.message || 'Registration failed.' }));
    }
  };

  if (successRegistration) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] py-16 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 text-center space-y-6">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 px-3 py-1 rounded-full">
              Registration Successful
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#10264A]">
              You're Successfully Registered!
            </h1>
            <p className="text-sm text-gray-600">
              Your registration for <strong className="text-[#10264A]">{successRegistration.eventTitle}</strong> has been confirmed.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-3 border border-gray-100">
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-gray-500">Registration ID:</span>
              <span className="font-bold text-[#10264A]">{successRegistration.id}</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-gray-500">Participant Name:</span>
              <span className="font-semibold text-gray-800">{successRegistration.fullName}</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-gray-500">Register Number:</span>
              <span className="font-semibold text-gray-800">{successRegistration.registerNumber}</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-gray-500">Event Date:</span>
              <span className="font-semibold text-gray-800">{successRegistration.eventDate}</span>
            </div>
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-gray-500">Status:</span>
              <span className="font-bold text-green-600">{successRegistration.status}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link
              to="/my-registrations"
              className="flex-1 bg-[#10264A] text-white py-3 rounded-xl font-bold text-sm shadow hover:bg-opacity-90 transition-all text-center"
            >
              View My Registrations
            </Link>
            <Link
              to="/events"
              className="flex-1 bg-gray-100 text-[#10264A] py-3 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all text-center"
            >
              Explore More Events
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FB] py-10 px-4">
      <div className="container mx-auto max-w-3xl">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#10264A] hover:text-[#D6AD60] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-100 space-y-8">
          {/* Header */}
          <div className="border-b border-gray-100 pb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-3 py-1 rounded-md">
              Official Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#10264A] mt-2">
              Student Event Registration Form
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Please fill in your student credentials carefully to secure your registration.
            </p>
          </div>

          {errors.submit && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-600 text-sm font-semibold flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{errors.submit}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Selected Event Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                Selected Event *
              </label>
              <select
                value={formData.eventId}
                onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-[#10264A] focus:outline-none focus:ring-2 focus:ring-[#10264A]"
              >
                {events.filter(e => e.isPublished).map(ev => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} ({ev.category} - {ev.date})
                  </option>
                ))}
              </select>
            </div>

            {/* Grid fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A] ${errors.fullName ? 'border-red-500' : 'border-gray-200'}`}
                  />
                </div>
                {errors.fullName && <span className="text-xs text-red-500">{errors.fullName}</span>}
              </div>

              {/* Register Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                  Register Number *
                </label>
                <div className="relative">
                  <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={formData.registerNumber}
                    onChange={(e) => setFormData({ ...formData, registerNumber: e.target.value })}
                    placeholder="e.g. APX20261042"
                    className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A] ${errors.registerNumber ? 'border-red-500' : 'border-gray-200'}`}
                  />
                </div>
                {errors.registerNumber && <span className="text-xs text-red-500">{errors.registerNumber}</span>}
              </div>

              {/* Department */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                  Department *
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  >
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Year of Study */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                  Year of Study *
                </label>
                <div className="relative">
                  <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <select
                    value={formData.yearOfStudy}
                    onChange={(e) => setFormData({ ...formData, yearOfStudy: e.target.value as any })}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Post Graduate">Post Graduate</option>
                  </select>
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="student@takshashila.edu"
                    className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A] ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                  />
                </div>
                {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
              </div>

              {/* Mobile Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A] ${errors.mobile ? 'border-red-500' : 'border-gray-200'}`}
                  />
                </div>
                {errors.mobile && <span className="text-xs text-red-500">{errors.mobile}</span>}
              </div>

              {/* Gender */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                  Gender *
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* College Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
                  College Name *
                </label>
                <input
                  type="text"
                  value={formData.collegeName}
                  onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                  placeholder="Takshashila University"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
                />
                {errors.collegeName && <span className="text-xs text-red-500">{errors.collegeName}</span>}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-[#10264A] rounded-xl font-bold text-sm transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-[#D6AD60] hover:bg-[#c59c50] text-[#10264A] rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Submit Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
