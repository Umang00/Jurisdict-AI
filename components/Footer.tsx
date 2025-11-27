import React from 'react';
import { Scale } from 'lucide-react';
import { PolicyKey } from '../types';

interface FooterProps {
  onOpenPolicy: (key: PolicyKey) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy }) => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-legal-900 rounded-md flex items-center justify-center text-white">
            <Scale className="w-5 h-5" />
          </div>
          <span className="font-serif font-bold text-lg text-legal-900">Jurisdict</span>
        </div>
        
        {/* Policies */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
           <button onClick={() => onOpenPolicy('privacy')} className="text-sm text-slate-500 hover:text-legal-900 transition-colors focus:outline-none focus:underline">Privacy Policy</button>
           <button onClick={() => onOpenPolicy('terms')} className="text-sm text-slate-500 hover:text-legal-900 transition-colors focus:outline-none focus:underline">Terms of Service</button>
           <button onClick={() => onOpenPolicy('security')} className="text-sm text-slate-500 hover:text-legal-900 transition-colors focus:outline-none focus:underline">Security</button>
           <button onClick={() => onOpenPolicy('cookies')} className="text-sm text-slate-500 hover:text-legal-900 transition-colors focus:outline-none focus:underline">Cookie Policy</button>
           <button onClick={() => onOpenPolicy('refund')} className="text-sm text-slate-500 hover:text-legal-900 transition-colors focus:outline-none focus:underline">Refund Policy</button>
        </div>

        {/* Copyright */}
        <p className="text-slate-500 text-sm text-center md:text-right">
          &copy; {new Date().getFullYear()} Jurisdict AI.
        </p>
      </div>
    </footer>
  );
};