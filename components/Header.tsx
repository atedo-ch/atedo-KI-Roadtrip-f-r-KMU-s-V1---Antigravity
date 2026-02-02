
import React from 'react';

interface HeaderProps {
  onReset: () => void;
  onStartCompass: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset, onStartCompass }) => {
  return (
    <header className="bg-[#193250]/90 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        <div 
          className="flex items-center cursor-pointer group" 
          onClick={onReset}
        >
          {/* Official atedo Logo */}
          <img 
            src="https://www.atedo.ch/img/logo-desktop-unendlichkeit.svg" 
            alt="atedo" 
            className="h-8 md:h-10 w-auto brightness-0 invert" 
          />
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={onStartCompass}
            className="btn-atedo btn-light text-sm px-6 py-2 hidden md:inline-flex"
          >
            <span>KI-Compass starten</span>
            <div className="btn-icon-circle">→</div>
          </button>
        </div>
      </div>
    </header>
  );
};
