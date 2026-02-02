
import React, { useState, useEffect } from 'react';

const messages = [
  "Analysiere Ihre Eingaben...",
  "Berechne Performance-Scores...",
  "Identifiziere Hebel für Ihr KMU...",
  "Erstelle pragmatische Roadmap...",
  "Fast fertig, fast wie ein Fondue: gut Ding will Weile haben."
];

export const Loader: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-4 border-white/5 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-atedo-teal rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-8 h-8 text-atedo-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3m0 18a10.003 10.003 0 01-8.128-4.12l.094-.148m13.364-1.89l-.08.13a10.003 10.003 0 01-13.364-1.89" />
          </svg>
        </div>
      </div>
      <h3 className="text-2xl font-black italic text-white mb-2">Navigator wird kalibriert</h3>
      <p className="text-white/40 max-w-sm h-6 transition-all duration-500 ease-in-out text-sm font-bold uppercase tracking-widest">
        {messages[index]}
      </p>
    </div>
  );
};
