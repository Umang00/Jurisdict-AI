import React from 'react';
import { Button } from './Button';
import { SectionId } from '../types';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToDemo = () => {
    document.getElementById(SectionId.DEMO)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTrial = () => {
    document.getElementById(SectionId.CONTACT)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={SectionId.HERO} className="relative pt-24 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <h1 className="text-4xl md:text-6xl font-serif text-legal-900 leading-tight mb-8">
            AI for Lawyers: <br className="hidden md:block" />
            <span className="text-legal-accent italic relative">
              Reliability, Not Creativity.
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-legal-accent/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Generate jurisdiction-correct memos in seconds using strict Ontario hierarchy:<br className="hidden sm:block" /> 
            <span className="font-semibold text-legal-900">Statutes &gt; Appellate Decisions &gt; Trial Level.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" onClick={scrollToTrial} className="group min-w-[200px]">
              Start 7-Day Free Trial
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" onClick={scrollToDemo} className="min-w-[200px]">
              See the Engine Work
            </Button>
          </div>
          <p className="mt-6 text-xs text-slate-400 font-medium tracking-wide uppercase">
            Full Access &bull; No Credit Card Required &bull; Zero Training Needed
          </p>
        </div>
      </div>
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-40 pointer-events-none">
         <div className="absolute top-[-10%] right-[-5%] w-[30rem] h-[30rem] bg-legal-accent/10 rounded-full blur-3xl mix-blend-multiply"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-legal-900/5 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>
    </section>
  );
};