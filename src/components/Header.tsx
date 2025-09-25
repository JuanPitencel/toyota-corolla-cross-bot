import React from 'react';
import { Car, FileText } from 'lucide-react';
import toyotaHero from '@/assets/toyota-corolla-hero.jpg';

export const Header: React.FC = () => {
  return (
    <header className="bg-card border-b border-border shadow-[var(--shadow-card)]">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-[var(--shadow-chat)]">
                <Car className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Toyota Assistant</h1>
                <p className="text-sm text-muted-foreground">Corolla Cross Hybrid Manual</p>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
            <FileText className="w-4 h-4" />
            <span>Owner's Manual Chat Support</span>
          </div>
        </div>
        
        {/* Hero Section */}
        <div className="mt-6 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Get instant help with your vehicle
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ask questions about features, maintenance, troubleshooting, or any section of your 
              Toyota Corolla Cross Hybrid owner's manual. Get accurate, helpful answers instantly.
            </p>
          </div>
          <div className="relative">
            <img 
              src={toyotaHero} 
              alt="Toyota Corolla Cross Hybrid" 
              className="w-full h-48 object-cover rounded-xl shadow-[var(--shadow-float)]"
            />
          </div>
        </div>
      </div>
    </header>
  );
};