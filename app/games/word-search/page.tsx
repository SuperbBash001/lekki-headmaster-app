"use client";

import { useState } from 'react';
import { Search } from 'lucide-react';

const WORDS_TO_FIND = ["SATIRE", "IRONY", "INTEGRITY", "JAPA", "CONFLICT"];
const GRID = [
  ['S', 'A', 'T', 'I', 'R', 'E', 'X', 'Y'],
  ['I', 'N', 'T', 'E', 'G', 'R', 'I', 'T'],
  ['X', 'Y', 'J', 'A', 'P', 'A', 'Z', 'Y'],
  ['C', 'O', 'N', 'F', 'L', 'I', 'C', 'T'],
  ['I', 'R', 'O', 'N', 'Y', 'B', 'L', 'P']
];

export default function WordSearch() {
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selection, setSelection] = useState("");

  const handleLetterClick = (letter: string) => {
    const newSelection = selection + letter;
    if (WORDS_TO_FIND.includes(newSelection)) {
      setFoundWords([...foundWords, newSelection]);
      setSelection(""); // Clear selection on match
    } else if (newSelection.length > 9) {
      setSelection(""); // Reset if it gets too long
    } else {
      setSelection(newSelection);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FF] py-20 px-6 flex flex-col items-center">
      <h1 className="text-3xl font-black mb-8 text-[#1E1E2F]">Literary Word Search</h1>
      
      {/* SELECTION PREVIEW (NEW) */}
      <div className="mb-6 h-12 flex flex-col items-center justify-center">
        {selection ? (
          <>
            <div className="bg-[#6C63FF] text-white px-6 py-2 rounded-full font-black tracking-widest">
              {selection}
            </div>
            <button onClick={() => setSelection("")} className="mt-2 text-xs font-bold text-red-400 hover:underline uppercase">
              Clear
            </button>
          </>
        ) : (
          <p className="text-gray-400 text-sm font-bold uppercase tracking-tighter italic">Tap letters to build a word</p>
        )}
      </div>

      <div className="grid grid-cols-8 gap-2 mb-10">
        {GRID.flat().map((letter, i) => (
          <button 
            key={i}
            onClick={() => handleLetterClick(letter)}
            className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg font-bold shadow-sm hover:bg-[#6C63FF] hover:text-white transition-colors"
          >
            {letter}
          </button>
        ))}
      </div>

      <div className="soft-card p-6 w-full max-w-md">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Search size={18} /> Words to Find:
        </h3>
        <div className="flex flex-wrap gap-3">
          {WORDS_TO_FIND.map(word => (
            <span 
              key={word} 
              className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${
                foundWords.includes(word) 
                ? 'bg-green-100 border-green-200 text-green-600 line-through' 
                : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}