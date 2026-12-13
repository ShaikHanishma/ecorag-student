import React from 'react';

export const AtmosphereLayer: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {/* Soft morning sunlight beam overlay */}
      <div 
        className="absolute -top-32 -left-20 w-[90vw] h-[85vh] bg-radial from-amber-100/35 via-emerald-100/20 to-transparent blur-3xl animate-sun-shimmer mix-blend-screen"
      />
      <div 
        className="absolute top-0 right-1/4 w-[60vw] h-[60vh] bg-radial from-emerald-300/15 via-emerald-100/10 to-transparent blur-2xl animate-pulse"
        style={{ animationDuration: '6s' }}
      />

      {/* Radiant sunbeams radiating from top-left */}
      <div 
        className="absolute -top-20 -left-10 w-full h-[80vh] opacity-40 mix-blend-overlay"
        style={{
          background: 'linear-gradient(135deg, rgba(254, 243, 199, 0.45) 0%, rgba(167, 243, 208, 0.15) 30%, transparent 70%)',
          clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0% 80%)'
        }}
      />

      {/* Moving morning mist / clouds */}
      <div className="absolute top-12 left-0 right-0 h-48 opacity-25 animate-cloud-slow">
        <svg viewBox="0 0 1200 200" className="w-full h-full text-white/50 fill-current blur-lg">
          <path d="M0,100 C150,160 350,40 500,90 C650,140 850,30 1000,80 C1100,110 1200,60 1200,60 L1200,200 L0,200 Z" />
        </svg>
      </div>
      <div className="absolute top-36 -left-40 right-0 h-40 opacity-20 animate-cloud-fast">
        <svg viewBox="0 0 1200 200" className="w-full h-full text-emerald-100/60 fill-current blur-xl">
          <path d="M0,80 C200,20 400,120 600,60 C800,0 1000,100 1200,50 L1200,200 L0,200 Z" />
        </svg>
      </div>

      {/* Gentle silhouette birds flying across morning sky */}
      <div className="animate-bird-1">
        <svg width="28" height="14" viewBox="0 0 24 10" className="fill-emerald-950/40 drop-shadow-sm">
          <path d="M 0 4 Q 6 0, 12 4 Q 18 0, 24 4 Q 18 8, 12 5 Q 6 8, 0 4 Z" />
        </svg>
      </div>

      <div className="animate-bird-2">
        <div className="flex space-x-3 items-center">
          <svg width="20" height="10" viewBox="0 0 24 10" className="fill-emerald-950/35">
            <path d="M 0 4 Q 6 0, 12 4 Q 18 0, 24 4 Q 18 8, 12 5 Q 6 8, 0 4 Z" />
          </svg>
          <svg width="15" height="8" viewBox="0 0 24 10" className="fill-emerald-950/30 transform -translate-y-2">
            <path d="M 0 4 Q 6 0, 12 4 Q 18 0, 24 4 Q 18 8, 12 5 Q 6 8, 0 4 Z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
