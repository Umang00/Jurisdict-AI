import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { LiveDemo } from './components/LiveDemo';
import { Comparison } from './components/Comparison';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { PolicyModal } from './components/PolicyModal';
import { SectionId, PolicyKey } from './types';
import { POLICIES } from './data/policies';
import { Check, Loader2 } from 'lucide-react';

function App() {
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [email, setEmail] = useState('');
  const [signupState, setSignupState] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleOpenPolicy = (key: PolicyKey) => {
    setActivePolicy(key);
  };

  const handleClosePolicy = () => {
    setActivePolicy(null);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSignupState('loading');
    
    // Simulate API call
    setTimeout(() => {
      setSignupState('success');
      setEmail('');
    }, 1500);
  };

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
               
               {signupState === 'success' ? (
                 <div className="bg-green-50 border border-green-200 rounded-lg p-8 max-w-lg mx-auto mb-10 animate-in fade-in zoom-in duration-300">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-legal-900 mb-2">Registration Successful</h3>
                    <p className="text-slate-600">Please check your inbox to activate your 7-day pass.</p>
                    <button 
                      onClick={() => setSignupState('idle')}
                      className="mt-4 text-sm text-legal-accent font-medium hover:underline"
                    >
                      Register another email
                    </button>
                 </div>
               ) : (
                 <form onSubmit={handleSignup} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-10">
                   <input 
                     type="email" 
                     required
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     placeholder="work_email@firm.ca" 
                     disabled={signupState === 'loading'}
                     className="flex-1 px-5 py-4 rounded-md bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-legal-accent focus:border-transparent outline-none shadow-sm text-base transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                   />
                   <button 
                     type="submit"
                     disabled={signupState === 'loading'}
                     className="bg-legal-900 text-white font-bold px-8 py-4 rounded-md hover:bg-legal-800 transition-all shadow-lg hover:shadow-xl whitespace-nowrap text-base disabled:opacity-80 disabled:cursor-not-allowed min-w-[200px] flex items-center justify-center"
                   >
                     {signupState === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Activate 7-Day Pass'}
                   </button>
                 </form>
               )}

               <div className="flex flex-col md:flex-row gap-4 justify-center items-center text-xs text-slate-400">
                 <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-600" /> Full Feature Access</span>
                 <span className="hidden md:block text-slate-300">&bull;</span>
                 <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-600" /> No Credit Card Required</span>
                 <span className="hidden md:block text-slate-300">&bull;</span>
                 <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-600" /> Law Society Compliant Security</span>
               </div>
            </div>
        </section>
      </main>
      <Footer onOpenPolicy={handleOpenPolicy} />
      
      {/* Policy Modal Overlay */}
      {activePolicy && (
        <PolicyModal 
          isOpen={!!activePolicy}
          onClose={handleClosePolicy}
          title={POLICIES[activePolicy].title}
          content={POLICIES[activePolicy].content}
          lastUpdated={POLICIES[activePolicy].lastUpdated}
        />
      )}
    </div>
  );
}

export default App;