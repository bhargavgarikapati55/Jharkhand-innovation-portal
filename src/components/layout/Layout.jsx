import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, hideFooter = false }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar />
      <main className="flex-grow pt-24">
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
