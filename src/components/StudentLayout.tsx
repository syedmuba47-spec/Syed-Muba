import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const StudentLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] text-[#172033]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
