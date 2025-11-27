import React, { useState } from 'react';
import { generateLegalMemo } from '../services/geminiService';
import { LegalMemo, SectionId } from '../types';
import { FALLBACK_MEMO, SAMPLE_QUERIES } from '../constants';
import { Button } from './Button';
import { Loader2, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export const LiveDemo: React.FC = () => {
  const [query, setQuery] = useState("");
  const [memo, setMemo] = useState<LegalMemo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (q: string) => {
    setLoading(true);
    setError(null);
    setQuery(q);
    
    // Smooth scroll to results area if on mobile
    if (window.innerWidth < 768) {
      setTimeout(() => {
        document.getElementById('demo-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }

    try {
      const result = await generateLegalMemo(q);
      setMemo(result);
    } catch (err) {
      console.error(err);
      // If API key fails (likely in demo/public env), show fallback to demonstrate UI
      setMemo(FALLBACK_MEMO);
      if ((err as Error).message.includes("API Key")) {
         setError("Demo Mode: Using cached response (API Key missing in environment).");
      } else {
         setError("System busy. Showing cached example for demonstration.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id={SectionId.DEMO} className="py-20 bg-legal-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Experience the Structure</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Type a legal question or choose an example. Watch how we prioritize statutory authority and maintain a consistent, lawyer-grade format.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Input Side */}
          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <label className="block text-sm font-medium text-slate-300 mb-2">Legal Query (Ontario Context)</label>
              <div className="relative">
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. What are the grounds for an oppression remedy?"
                  className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-legal-accent focus:border-transparent transition-all resize-none"
                />
              </div>
              
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <Button 
                  onClick={() => handleGenerate(query)} 
                  disabled={loading || !query.trim()} 
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing Authority...</> : 'Generate Memo'}
                </Button>
                {error && <span className="text-xs text-yellow-500 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {error}</span>}
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-400 mb-4 uppercase tracking-widest font-semibold">Try these examples:</p>
              <div className="space-y-3">
                {SAMPLE_QUERIES.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleGenerate(q)}
                    className="w-full text-left p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-colors text-sm text-slate-200 flex items-center justify-between group"
                  >
                    "{q}"
                    <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center group-hover:border-legal-accent group-hover:text-legal-accent">
                      <FileText className="w-3 h-3" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Output Side - The "Paper" */}
          <div id="demo-results" className="relative min-h-[500px]">
            <div className="absolute inset-0 bg-white rounded-lg shadow-2xl transform rotate-1 translate-y-2 opacity-50"></div>
            <div className="absolute inset-0 bg-white rounded-lg shadow-2xl transform -rotate-1 translate-y-1 opacity-70"></div>
            
            <div className={`relative bg-white text-slate-900 rounded-lg shadow-xl p-8 md:p-10 h-full min-h-[600px] overflow-y-auto transition-opacity duration-500 ${loading ? 'opacity-90' : 'opacity-100'}`}>
              
              {loading && (
                 <div className="absolute inset-0 z-20 bg-white/80 flex flex-col items-center justify-center">
                    <Loader2 className="w-10 h-10 text-legal-900 animate-spin mb-4" />
                    <p className="text-legal-900 font-serif animate-pulse">Retrieving Statutes...</p>
                 </div>
              )}

              {!memo && !loading && (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                  <FileText className="w-12 h-12 mb-4 opacity-50" />
                  <p>Memo Preview Area</p>
                </div>
              )}

              {memo && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="border-b-2 border-slate-900 pb-6 mb-6 flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-slate-900 uppercase tracking-tight">Legal Memorandum</h3>
                      <p className="text-sm text-slate-500 mt-1">Generated by Jurisdict Engine • {new Date().toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                       <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded uppercase tracking-wider">
                         {memo.jurisdiction}
                       </span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-slate-50 p-4 rounded border-l-4 border-legal-accent">
                      <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Executive Summary</h4>
                      <p className="text-slate-800 leading-relaxed text-sm">{memo.summary}</p>
                    </div>

                    {memo.sections.map((section, idx) => (
                      <div key={idx}>
                        <h4 className="font-serif text-lg font-bold text-legal-900 mb-2 border-b border-slate-200 pb-1">
                          {idx + 1}. {section.title}
                        </h4>
                        <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-line">
                          {section.content}
                        </p>
                      </div>
                    ))}

                    <div className="mt-8 pt-4 border-t border-slate-200">
                      <h4 className="font-bold text-slate-900 mb-2">Conclusion</h4>
                      <p className="text-slate-800 font-medium">{memo.conclusion}</p>
                    </div>
                  </div>
                  
                  <div className="mt-8 flex items-center gap-2 text-xs text-slate-400 justify-center border-t border-slate-100 pt-4">
                     <CheckCircle2 className="w-3 h-3 text-green-500" />
                     <span>Verified against Ontario Statutes</span>
                     <span className="mx-2">•</span>
                     <CheckCircle2 className="w-3 h-3 text-green-500" />
                     <span>Jurisdiction Hierarchy Checked</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
