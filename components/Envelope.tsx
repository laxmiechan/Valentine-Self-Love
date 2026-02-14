
import React from 'react';

interface EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
  message: string;
}

const Envelope: React.FC<EnvelopeProps> = ({ isOpen, onOpen, message }) => {
  return (
    <div 
      className={`relative w-64 h-40 md:w-80 md:h-52 cursor-pointer transition-all duration-700 ease-in-out ${isOpen ? 'translate-y-16' : 'translate-y-0'}`}
      onClick={!isOpen ? onOpen : undefined}
    >
      {/* Background/Base of Envelope */}
      <div className={`absolute inset-0 bg-rose-100 rounded-lg shadow-xl transition-all duration-700 ${isOpen ? 'opacity-40 z-0' : 'z-10'}`}>
        <div className="absolute inset-0 bg-rose-200 opacity-20" style={{ clipPath: 'polygon(0 0, 50% 50%, 100% 0)' }}></div>
      </div>

      {/* The Letter - Adjusted translation to stay within view */}
      <div 
        className={`absolute inset-x-2 bottom-2 top-2 bg-white rounded shadow-2xl p-4 flex flex-col items-center justify-center text-center transition-all duration-700 ease-out ${
          isOpen ? '-translate-y-36 opacity-100 scale-105 z-50' : 'translate-y-0 opacity-0 z-0'
        }`}
      >
        <p className="text-rose-700 font-serif italic text-base md:text-lg leading-snug">
          "{message}"
        </p>
        <div className="mt-3 w-8 h-0.5 bg-rose-200"></div>
        <p className="mt-2 text-[9px] text-rose-400 tracking-widest uppercase font-bold">Surat Cinta Untukmu</p>
      </div>

      {/* Top Flap */}
      <div 
        className={`absolute top-0 inset-x-0 h-1/2 bg-rose-300 rounded-t-lg transition-all duration-700 origin-top ${
          isOpen ? 'rotate-x-180 -translate-y-full opacity-0 z-0' : 'z-30'
        }`}
        style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}
      ></div>

      {/* Front Flaps (Sides and Bottom) */}
      {!isOpen && (
        <div className="absolute inset-0 z-20 pointer-events-none">
           <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-rose-50 opacity-50 rounded-b-lg" style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}></div>
        </div>
      )}

      {/* Decorative Heart */}
      {!isOpen && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 animate-pulse text-3xl">
          ❤️
        </div>
      )}

      {!isOpen && (
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-rose-400 text-[11px] font-medium opacity-80 animate-bounce whitespace-nowrap">
          Ketuk untuk buka 💌
        </div>
      )}
    </div>
  );
};

export default Envelope;
