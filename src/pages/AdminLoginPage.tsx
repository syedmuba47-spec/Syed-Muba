import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, GraduationCap, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminLoginPage: React.FC = () => {
  const { loginAdmin } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@takshashila.edu');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if ((email === 'admin@takshashila.edu' || email === 'admin@apex.edu') && password === 'admin123') {
      loginAdmin(email);
      navigate('/admin/dashboard');
    } else {
      setError('Invalid admin credentials. Please use demo credentials provided below.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-gray-100 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 bg-[#10264A] text-[#D6AD60] rounded-2xl flex items-center justify-center mx-auto shadow-lg">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#10264A] bg-[#D6AD60]/20 px-3 py-1 rounded-full">
              Secure Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#10264A] mt-2">
              Administrator Login
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Takshashila University Event Management & Control Panel
            </p>
          </div>
        </div>

        {/* Demo Credentials Box */}
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 text-xs space-y-2">
          <div className="font-bold text-[#10264A] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600" /> Demo Credentials (Pre-filled):
          </div>
          <div className="text-gray-700 pl-5 space-y-1">
            <div>Email: <strong className="font-mono text-[#10264A]">admin@takshashila.edu</strong></div>
            <div>Password: <strong className="font-mono text-[#10264A]">admin123</strong></div>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
              Admin Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#10264A]">
              Password *
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#10264A]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#10264A] hover:bg-opacity-90 text-white py-3 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>Login to Dashboard</span> <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2">
          <Link
            to="/"
            className="text-xs font-semibold text-gray-500 hover:text-[#10264A] transition-colors"
          >
            &larr; Back to Student Website
          </Link>
        </div>
      </div>
    </div>
  );
};
