
import React from 'react';
import { Navbar } from '../components/common/Header/Navbar';
import { Footer } from '../components/common/Footer/Footer';
import { OfferBar } from '../components/common/Header/OfferBar';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';

export function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#1a1a1a] font-sans antialiased">
      <header className="flex flex-col z-50 relative">
          <Navbar />
          <OfferBar />
      </header>
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {children}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
