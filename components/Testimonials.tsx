import React from 'react';
import { SectionId } from '../types';
import { Quote, Star } from 'lucide-react';

const TestimonialCard: React.FC<{ quote: string; author: string; role: string; firm: string }> = ({ quote, author, role, firm }) => (
  <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow duration-300">
    <div className="mb-6">
      <div className="flex gap-1 mb-4">
        {[1, 2, 3, 4, 5].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-legal-accent text-legal-accent" />
        ))}
      </div>
      <Quote className="w-8 h-8 text-legal-accent/30 mb-4" />
      <p className="text-slate-700 italic leading-relaxed text-base md:text-lg">"{quote}"</p>
    </div>
    <div className="mt-auto border-t border-slate-100 pt-4">
      <p className="font-bold text-legal-900 font-serif">{author}</p>
      <p className="text-sm text-slate-500 font-medium">{role}</p>
      <p className="text-xs text-slate-400 uppercase tracking-wide mt-1">{firm}</p>
    </div>
  </div>
);

export const Testimonials: React.FC = () => {
  return (
    <section id={SectionId.TESTIMONIALS} className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-legal-900 mb-4">Trusted by Ontario's Legal Community</h2>
          <p className="text-lg text-slate-600">
            See why firms are switching from creative chatbots to our reliable, fine-tuned research engine.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <TestimonialCard 
            quote="The biggest risk with AI is citation hallucination. Jurisdict’s retrieval-augmented approach is the first time I’ve felt comfortable using an engine for first-pass research. It distinguishes binding Ontario Court of Appeal decisions from persuasive lower court findings perfectly."
            author="Marcus Thorne"
            role="Commercial Litigator"
            firm="Thorne & Partners LLP"
          />
          <TestimonialCard 
            quote="I don't want my research tool to be 'creative'. I want it to be rigid, accurate, and boring. Jurisdict delivers exactly that: structured memos that follow the IRAC method, cite the correct statutes, and don't make things up. It's essentially a senior associate in a box."
            author="Sarah Langford"
            role="Family Law Associate"
            firm="Langford Law Chambers"
          />
          <TestimonialCard 
            quote="The efficiency gains are real, but the consistency is what keeps us subscribed. If three different associates query the same issue, we get the same structured analysis. That predictability is essential for our firm's quality control standards."
            author="James Rivera"
            role="Managing Partner"
            firm="Rivera Legal Group"
          />
        </div>
      </div>
    </section>
  );
};