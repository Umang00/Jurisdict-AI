import React from 'react';
import { Scale } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-legal-900 rounded-md flex items-center justify-center text-white">
            <Scale className="w-5 h-5" />
          </div>
          <span className="font-serif font-bold text-lg text-legal-900">Jurisdict</span>
        </div>
        
        <p className="text-slate-500 text-sm text-center md:text-right">
          © {new Date().getFullYear()} Jurisdict AI. Built for Ontario.<br />
          Reliability not Creativity.
        </p>
      </div>
    </footer>
  );
};
