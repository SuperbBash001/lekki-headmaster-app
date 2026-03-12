"use client";

import { useState } from 'react';
import { Users, CheckCircle, XCircle, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

const PAIRS = [
  { id: 1, trait: "Obsessed with the 'Stardom Standard'", name: "Bepo Adewale" },
  { id: 2, trait: "Wants to move to London permanently", name: "Seri Adewale" },
  { id: 3, trait: "Inherited a struggling school legacy", name: "Mrs. Ibidun Gloss" },
  { id: 4, trait: "Lazy English teacher with poor grammar", name: "Mr. Fafore" },
  { id: 5, trait: "Tried to bribe Bepo with an AC unit", name: "Chief Omotola" },
];

export default function MatchGame() {
  const [selectedTrait, setSelectedTrait] = useState<number | null>(null);
  const [matches, setMatches] = useState<number[]>([]);
  const [error, setError] = useState<boolean>(false);

  const handleTraitClick = (id: number) => {
    if (matches.includes(id)) return;
    setSelectedTrait(id);
    setError(false);
  };

  const handleNameClick = (id: number) => {
    if (selectedTrait === id) {
      setMatches([...matches, id]);
      setSelectedTrait(null);
      setError(false);
    } else if (selectedTrait !== null) {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  const reset = () => {
    setMatches([]);
    setSelectedTrait(null);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FF] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-[#1E1E2F] mb-2">Character Match</h1>
          <p className="text-gray-500">Match the description to the correct person!</p>
        </div>

        {matches.length === PAIRS.length ? (
          <div className="soft-card p-12 text-center animate-in zoom-in">
            <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
            <h2 className="text-3xl font-bold mb-4">Master of Characters!</h2>
            <p className="text-gray-500 mb-8">You know the cast of The Lekki Headmaster perfectly.</p>
            <button onClick={reset} className="btn-primary px-8 py-3 rounded-xl mx-auto flex items-center gap-2">
              <RefreshCcw size={18} /> Play Again
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* TRAITS COLUMN */}
            <div className="space-y-4">
              <h3 className="font-black text-[#6C63FF] uppercase tracking-widest text-sm mb-4">Descriptions</h3>
              {PAIRS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleTraitClick(p.id)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all ${
                    matches.includes(p.id) ? 'bg-green-100 border-green-200 opacity-50 cursor-default' :
                    selectedTrait === p.id ? 'border-[#6C63FF] bg-[#6C63FF]/5 shadow-md' : 'bg-white border-transparent'
                  }`}
                >
                  <p className="font-bold text-[#1E1E2F]">{p.trait}</p>
                </button>
              ))}
            </div>

            {/* NAMES COLUMN */}
            <div className="space-y-4">
              <h3 className="font-black text-[#00C2FF] uppercase tracking-widest text-sm mb-4">Characters</h3>
              {/* Shuffling names for difficulty (Manual shuffle for now) */}
              {[...PAIRS].reverse().map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleNameClick(p.id)}
                  className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex justify-between items-center ${
                    matches.includes(p.id) ? 'bg-green-100 border-green-200 opacity-0 pointer-events-none' :
                    error && selectedTrait !== null ? 'border-red-500 animate-shake' : 'bg-white border-transparent shadow-sm hover:border-[#00C2FF]'
                  }`}
                >
                  <span className="font-black text-[#1E1E2F]">{p.name}</span>
                  <Users size={18} className="text-gray-300" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}