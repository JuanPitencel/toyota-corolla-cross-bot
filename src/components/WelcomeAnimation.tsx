import React, { useState, useEffect } from 'react';

interface WelcomeAnimationProps {
  onComplete: () => void;
}

export const WelcomeAnimation: React.FC<WelcomeAnimationProps> = ({ onComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade out after 5 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 5000);

    // Complete animation after fade out (5.8 seconds total)
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 5800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background transition-opacity duration-700 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className={`flex flex-col items-center space-y-8 transition-all duration-700 ${
        fadeOut ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
      }`}>
        {/* Bot Avatar */}
        <div className="relative">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-primary/20 animate-pulse">
            <img 
              src="/toyotaBot-.webp" 
              alt="Yuki - Toyota Assistant" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-3xl bg-primary/10 blur-xl -z-10 scale-110"></div>
        </div>

        {/* Greeting Text */}
        <div className="text-center space-y-4 px-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground animate-fade-in">
            Hello! I'm <span className="text-primary">Yuki</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground font-medium max-w-md animate-fade-in-delay">
            Your assistant based on the Toyota Corolla Cross Owner's Manual
          </p>
        </div>

        {/* Loading dots */}
        <div className="flex space-x-2 mt-4">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
};
