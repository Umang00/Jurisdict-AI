import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { LiveDemo } from './components/LiveDemo';
import { Comparison } from './components/Comparison';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { SectionId } from './types';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header />
      <main>
        <Hero />
        <Features />
        <LiveDemo />
        <Comparison />
        <Testimonials />
        
        {/* Free Trial CTA Section */}
        <section id={SectionId.CONTACT} className="py-24 bg-white text-center border-t border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-legal-900 via-legal-accent to-legal-900 opacity-20"></div>
            <div className="container mx-auto px-4 max-w-3xl relative z-10">
               <span className="text-legal-accent font-bold tracking-widest text-xs uppercase mb-3 block">Risk-Free Evaluation</span>
               <h2 className="text-4xl md:text-5xl font-serif text-legal-900 mb-6 leading-tight">Stop Correcting Chatbots. <br/> Start Litigating.</h2>
               <p className="text-slate-600 mb-10 text-lg leading-relaxed max-w-2xl mx-auto">
                 Experience the precision of a fine-tuned engine built strictly for Ontario law. 
                 Get 7 days of full access—generate unlimited memos, verify hierarchy, and see why "boring" is better.
               </p>
               <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6">
                 <input 
                   type="email" 
                   placeholder="work_email@firm.ca" 
                   className="flex-1 px-5 py-4 rounded-md border border-slate-300 focus:ring-2 focus:ring-legal-900 focus:border-transparent outline-none shadow-sm text-base"
                 />
                 <button className="bg-legal-900 text-white font-bold px-8 py-4 rounded-md hover:bg-legal-800 transition-all shadow-lg hover:shadow-xl whitespace-nowrap text-base">
                   Activate 7-Day Pass
                 </button>
               </div>
               <div className="flex flex-col md:flex-row gap-4 justify-center items-center text-xs text-slate-400">
                 <span className="flex items-center gap-1">✅ Full Feature Access</span>
                 <span className="hidden md:block">•</span>
                 <span className="flex items-center gap-1">✅ No Credit Card Required</span>
                 <span className="hidden md:block">•</span>
                 <span className="flex items-center gap-1">✅ Law Society Compliant Security</span>
               </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;