import React from 'react';
import { Header } from '@/components/Header';
import { ChatInterface } from '@/components/ChatInterface';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-6xl mx-auto h-[calc(100vh-200px)]">
        <div className="p-4 h-full">
          <div className="bg-card rounded-xl shadow-[var(--shadow-float)] h-full overflow-hidden">
            <ChatInterface />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
