"use client";

import { Quote, User, Info } from 'lucide-react';

const QUOTES = [
  { text: "Stardom is not a place, it is a choice we make every day.", speaker: "Bepo Adewale", context: "Addressing the staff.", meaning: "Integrity is internal, not based on your environment." },
  { text: "Nigeria is a sinking ship, Bepo. Don't drown with it.", speaker: "Seri Adewale", context: "The UK phone call.", meaning: "Highlights the 'Japa' syndrome and loss of faith in the country." },
  // ... more quotes
];

export default function QuotesPage() {
  return (
    <div className="min-h-screen py-20 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-[#1E1E2F] mb-4">Famous Quotes</h1>
        <p className="text-gray-500 italic">"Who said what?" — A frequent JAMB question type.</p>
      </div>

      <div className="grid gap-8">
        {QUOTES.map((q, i) => (
          <div key={i} className="soft-card p-10 bg-white relative">
            <Quote className="absolute top-6 right-6 text-gray-100" size={60} />
            <p className="text-2xl font-bold text-[#1E1E2F] mb-6 italic leading-relaxed">"{q.text}"</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
              <div className="flex items-center gap-3">
                <User className="text-[#6C63FF]" size={20} />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Speaker</p>
                  <p className="font-bold text-[#1E1E2F]">{q.speaker}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Info className="text-[#00C2FF]" size={20} />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Context / Meaning</p>
                  <p className="text-sm text-gray-600">{q.meaning}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}