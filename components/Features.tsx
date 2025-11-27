import React from 'react';
import { SectionId } from '../types';
import { ShieldCheck, Gavel, GitCommit, Zap } from 'lucide-react';

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-legal-light rounded-lg flex items-center justify-center text-legal-900 mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-legal-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed text-sm md:text-base">{desc}</p>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id={SectionId.FEATURES} className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-serif text-legal-900 mb-4">Fine-tuning teaches habits, not just facts.</h2>
          <p className="text-slate-600 text-lg">
            A general LLM writes like a chat bot. Jurisdict writes like a litigator. 
            We've trained the model to respect the hierarchy of Canadian law.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6" />}
            title="Zero Drift"
            desc="If we type in the same query, we get the same memo. Consistency is the bedrock of reliable counsel."
          />
          <FeatureCard 
            icon={<Gavel className="w-6 h-6" />}
            title="Jurisdiction Locked"
            desc="Always Ontario first. The model understands that a BC Supreme Court decision isn't binding here."
          />
          <FeatureCard 
            icon={<GitCommit className="w-6 h-6" />}
            title="Structured Reasoning"
            desc="Strict adherence to schemas. Issue -> Rule -> Analysis -> Conclusion. No rambling."
          />
           <FeatureCard 
            icon={<Zap className="w-6 h-6" />}
            title="Lightweight Speed"
            desc="Fine-tuned models run smaller and faster. Complex memos in ~20 seconds, not minutes."
          />
        </div>
      </div>
    </section>
  );
};
