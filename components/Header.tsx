import React, { useState, useEffect } from 'react';
import { SectionId } from '../types';
import { Button } from './Button';
import { Scale, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo(SectionId.HERO)}>
          <div className="w-8 h-8 bg-legal-900 rounded-md flex items-center justify-center text-white">
            <Scale className="w-5 h-5" />
          </div>
          <span className="font-serif font-bold text-xl text-legal-900">Jurisdict</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollTo(SectionId.FEATURES)} className="text-sm font-medium text-slate-600 hover:text-legal-900 transition-colors">Why It Works</button>
          <button onClick={() => scrollTo(SectionId.COMPARISON)} className="text-sm font-medium text-slate-600 hover:text-legal-900 transition-colors">Comparison</button>
          <button onClick={() => scrollTo(SectionId.TESTIMONIALS)} className="text-sm font-medium text-slate-600 hover:text-legal-900 transition-colors">Testimonials</button>
          <Button size="sm" onClick={() => scrollTo(SectionId.CONTACT)}>Free Trial</Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-legal-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
           {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-slate-200 p-4 md:hidden flex flex-col gap-4 shadow-lg">
          <button onClick={() => scrollTo(SectionId.FEATURES)} className="text-left py-2 font-medium text-slate-700">Why It Works</button>
          <button onClick={() => scrollTo(SectionId.COMPARISON)} className="text-left py-2 font-medium text-slate-700">Comparison</button>
          <button onClick={() => scrollTo(SectionId.TESTIMONIALS)} className="text-left py-2 font-medium text-slate-700">Testimonials</button>
          <Button className="w-full" onClick={() => scrollTo(SectionId.CONTACT)}>Start Free Trial</Button>
        </div>
      )}
    </header>
  );
};