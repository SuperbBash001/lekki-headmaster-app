"use client";

import { Users, Heart, Zap, Shield } from 'lucide-react';

const CHARACTERS = [
  {
    name: "Bepo Adewale",
    role: "Protagonist / Headmaster",
    description: "A disciplined, principled educator at Stardom Schools. He represents the struggle for integrity in a corrupt environment.",
    traits: ["Principled", "Disciplined", "Conflicted"],
    relationship: "Husband to Seri; Employee of Mrs. Gloss.",
    moment: "His refusal of a massive bribe to manipulate student records."
  },
  {
    name: "Seri Adewale",
    role: "Bepo's Wife",
    description: "Currently living in the UK. She represents the 'Japa' pressure, constantly urging Bepo to leave Nigeria for a better life.",
    traits: ["Ambitious", "Persistent", "Practical"],
    relationship: "Wife to Bepo.",
    moment: "Issuing Bepo an ultimatum regarding their future in the UK."
  },
  {
    name: "Mrs. Ibidun Gloss",
    role: "School MD",
    description: "The owner of Stardom Schools. She struggles to maintain her father's legacy amidst staff departures and rising costs.",
    traits: ["Pragmatic", "Stressed", "Resilient"],
    relationship: "Bepo's employer.",
    moment: "Her confrontation with staff members over the school's falling standards."
  }
];

export default function CharactersPage() {
  return (
    <div className="min-h-screen py-16 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E1E2F] mb-4">Meet the Characters</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Understanding the people behind the story is key to acing JAMB Literature. Here is a breakdown of the major players in The Lekki Headmaster.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CHARACTERS.map((char) => (
          <div key={char.name} className="soft-card p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#6C63FF] opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
            
            <h2 className="text-2xl font-bold text-[#6C63FF] mb-1">{char.name}</h2>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{char.role}</p>
            
            <p className="text-gray-600 mb-6 leading-relaxed italic">"{char.description}"</p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Zap className="text-[#FFD166] mt-1" size={18} />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Key Moment</p>
                  <p className="text-sm text-gray-700 font-medium">{char.moment}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="text-[#00C2FF] mt-1" size={18} />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Relationships</p>
                  <p className="text-sm text-gray-700 font-medium">{char.relationship}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}