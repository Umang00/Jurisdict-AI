import React from 'react';
import { SectionId } from '../types';
import { X, Check } from 'lucide-react';

export const Comparison: React.FC = () => {
  return (
    <section id={SectionId.COMPARISON} className="py-24 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
             <h2 className="text-3xl md:text-4xl font-serif text-legal-900 mb-6">
               Why generic AI isn't enough for legal work.
             </h2>
             <p className="text-lg text-slate-600 mb-8 leading-relaxed">
               Most tools focus on "chatting" with documents. We focus on <strong>synthesizing</strong> authority.
               <br /><br />
               Legal work demands a specific hierarchy that foundation models ignore in favor of conversational fluency.
               Fine-tuning shapes the tone and reasoning patterns you expect from a senior associate — without the overhead.
             </p>
             
             <div className="pl-6 border-l-4 border-legal-accent/50">
               <p className="italic text-slate-700 font-medium text-lg">
                 "If we type in the same queries, we should get the same memos. Consistency and reliability – not creativity – is the entire point."
               </p>
             </div>
          </div>
          
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 shadow-lg">
             <div className="grid grid-cols-2 gap-x-8 gap-y-8">
                
                {/* Headers */}
                <div className="pb-4 border-b border-slate-200">
                  <h4 className="font-bold text-slate-400 uppercase text-xs tracking-widest">Generic LLMs</h4>
                </div>
                <div className="pb-4 border-b border-slate-200">
                  <h4 className="font-bold text-legal-900 uppercase text-xs tracking-widest">Jurisdict Engine</h4>
                </div>

                {/* Row 1 */}
                <div className="text-slate-500 text-sm flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                     <X className="w-3 h-3" />
                   </div>
                   <span>Conversational, chatty answers</span>
                </div>
                <div className="text-legal-900 font-medium text-sm flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-0.5">
                     <Check className="w-3 h-3" />
                   </div>
                   <span>Structured Legal Memos (IRAC)</span>
                </div>

                 {/* Row 2 */}
                <div className="text-slate-500 text-sm flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                     <X className="w-3 h-3" />
                   </div>
                   <span>Confuses US/UK case law</span>
                </div>
                <div className="text-legal-900 font-medium text-sm flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-0.5">
                     <Check className="w-3 h-3" />
                   </div>
                   <span>Hierarchy: Statutes &gt; Appellate</span>
                </div>

                 {/* Row 3 */}
                <div className="text-slate-500 text-sm flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                     <X className="w-3 h-3" />
                   </div>
                   <span>Inconsistent formatting</span>
                </div>
                <div className="text-legal-900 font-medium text-sm flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-0.5">
                     <Check className="w-3 h-3" />
                   </div>
                   <span>Predictable structure every time</span>
                </div>

                 {/* Row 4 */}
                <div className="text-slate-500 text-sm flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                     <X className="w-3 h-3" />
                   </div>
                   <span>Prone to hallucinations</span>
                </div>
                <div className="text-legal-900 font-medium text-sm flex items-start gap-3">
                   <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-0.5">
                     <Check className="w-3 h-3" />
                   </div>
                   <span>RAG + Verification Layers</span>
                </div>

             </div>
          </div>
        </div>
      </div>
    </section>
  );
};