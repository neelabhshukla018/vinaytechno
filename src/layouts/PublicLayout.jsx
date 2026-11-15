import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import FloatingWhatsApp from '../components/common/FloatingWhatsApp';
import ConfigAlert from '../components/common/ConfigAlert';
import { Toaster } from 'sonner';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text">
      <ConfigAlert />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}
