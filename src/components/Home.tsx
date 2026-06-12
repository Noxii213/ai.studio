import React from 'react';
import { ChevronDown, Sparkles, Compass } from 'lucide-react';
import { TabType } from '../types';

interface HomeProps {
  onNavigate: (tab: TabType) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div id="home-view" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="Portfolio Background" 
          className="w-full h-full object-cover scale-105 animate-pulse-slow filter brightness-95" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7QhXiBQfmPuShSLdSS8fnJUvVBq7xWQagVRtqb-fDVhjNRxCAHzU-CnM_cDZKANm8c_PtPOUbSa9DoZEPgBAXodPeA9T5NXSFk53xVnxcpZ7aZvroGzVtqeQIYV7M9-QCQe8Kc8P2mhD5UxSccuv7Hi64AUkm3I0Nqk3dr34IaRNfFhusw4aNHDCQnJgC2yKAQOVZ9ZTQ-xkdmKD0FxkF5L9u_Tov1Cm_lDf3ZOiK-pTsgPqDPn6NeD72GaQLMO8vgU9rpZ-ByjpY"
          onError={(e) => {
            // Backup styling in case Google hotlink is blocked
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        {/* Soft elegant gradient scrim overlay */}
        <div className="absolute inset-0 hero-scrim mix-blend-multiply bg-primary/25 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-15"></div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl flex flex-col items-center select-none">
        
        {/* Sparkle Tag */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 backdrop-blur-md border border-primary-fixed-dim/30 font-semibold tracking-[0.2em] uppercase text-xs text-primary-fixed-dim mb-6 animate-bounce-slow">
          <Sparkles className="w-4 h-4 text-primary-fixed-dim fill-primary-fixed-dim/30" />
          <span>Welcome to my Digital Space</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-sans text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-8 text-glow leading-tight tracking-tight drop-shadow-lg">
          성장하는 즐거움,<br />
          <span className="text-primary-fixed-dim drop-shadow-[0_0_15px_rgba(208,188,255,0.7)] bg-gradient-to-r from-primary-fixed-dim via-white to-primary-fixed-dim bg-clip-text text-transparent">박시후</span>의 포트폴리오
        </h1>

        {/* Quick Links inside Hero for high-fidelity interactive engagement */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4 animate-fade-in delay-200">
          <button 
            id="hero-go-career"
            onClick={() => onNavigate('career')}
            className="px-6 py-3 bg-primary hover:bg-primary-container text-white text-sm font-semibold rounded-full flex items-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-95 cursor-pointer border border-primary/20"
          >
            <Compass className="w-4 h-4" />
            <span>진로 로드맵 탐색</span>
          </button>
          
          <button 
            id="hero-go-reading"
            onClick={() => onNavigate('reading')}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-full backdrop-blur-sm border border-white/20 transition-all active:scale-95 cursor-pointer"
          >
            <span>독서 기록 보기</span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator (matches screenshot perfectly) */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/60 pointer-events-none animate-bounce z-20">
        <span className="text-xs font-semibold tracking-wider mb-2 uppercase text-white/80">Explore the navigation to learn more</span>
        <ChevronDown className="w-5 h-5 text-primary-fixed-dim" />
      </div>

    </div>
  );
}
