/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Phone } from 'lucide-react';
import { TabType } from './types';
import Home from './components/Home';
import Career from './components/Career';
import Reading from './components/Reading';
import Games from './components/Games';
import MealAssistant from './components/MealAssistant';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor header outline transitions on scroll depth
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Back to top on tab swap
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [activeTab]);

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen font-sans overflow-x-hidden antialiased select-none selection:bg-primary/20">
      
      {/* Sticky top navbar */}
      <header 
        id="app-header-nav"
        className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-surface/95 shadow-md border-b border-outline-variant/50' 
            : 'bg-surface/80 border-b border-outline-variant/20'
        } glass-nav`}
      >
        <div className="flex justify-between items-center px-6 sm:px-8 w-full max-w-[1280px] mx-auto h-16">
          
          {/* Logo */}
          <button 
            id="logo-home-nav"
            onClick={() => setActiveTab('home')}
            className="font-sans text-xl sm:text-2xl font-black text-primary hover:opacity-85 transition-opacity active:scale-95 duration-200 cursor-pointer select-none"
          >
            STUDENT PORTFOLIO
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 h-full">
            {[
              { id: 'home', label: 'House' },
              { id: 'career', label: 'Career' },
              { id: 'reading', label: 'Reading' },
              { id: 'games', label: 'Games' },
              { id: 'meal-assistant', label: 'Meal Assistant' }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  id={`nav-tab-${tab.id}`}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`font-sans text-sm font-semibold h-full px-1 border-b-2 transition-all cursor-pointer ${
                    isActive 
                      ? 'text-primary border-primary font-bold' 
                      : 'text-on-surface-variant border-transparent hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

        </div>
      </header>

      {/* Main viewport Container slots */}
      <main className="flex-grow">
        {activeTab === 'home' && <Home onNavigate={setActiveTab} />}
        {activeTab === 'career' && <Career onNavigate={setActiveTab} />}
        {activeTab === 'reading' && <Reading />}
        {activeTab === 'games' && <Games />}
        {activeTab === 'meal-assistant' && <MealAssistant />}
      </main>

      {/* Global generic footer matching screenshot layout */}
      <footer className="bg-surface-container-low border-t border-outline-variant/35 w-full py-12 shrink-0 text-left">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 sm:px-8 max-w-[1280px] mx-auto gap-8">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <button 
              id="footer-logo-nav"
              onClick={() => setActiveTab('home')}
              className="font-sans text-xl font-extrabold text-primary mb-2 hover:opacity-80 transition-opacity cursor-pointer"
            >
              STUDENT PORTFOLIO
            </button>
            <p className="text-xs text-on-surface-variant font-medium">
              © 2024 High School Student Portfolio. Built with ambition.
            </p>
          </div>

          {/* Legal / Social hooks */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-on-surface-variant">
            <a 
              href="mailto:newyho213@gmail.com"
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Email
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-primary transition-colors cursor-pointer"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-primary transition-colors cursor-pointer"
            >
              GitHub
            </a>
          </div>

        </div>
      </footer>

    </div>
  );
}
