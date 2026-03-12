"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, User, ShieldCheck, GraduationCap } from "lucide-react";

interface CharacterProps {
  name: string;
  role: string;
  traits: string[];
  description: string;
  isMajor?: boolean;
}

export default function CharacterCard({ name, role, traits, description, isMajor }: CharacterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`bg-white rounded-2xl border transition-all duration-300 ${
      isExpanded ? 'border-blue-500 shadow-md' : 'border-gray-100 shadow-sm'
    }`}>
      <div 
        className="p-5 flex justify-between items-center cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-full ${isMajor ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
            {isMajor ? <ShieldCheck size={24} /> : <User size={24} />}
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-lg">{name}</h3>
            <p className="text-sm text-gray-500 font-medium">{role}</p>
          </div>
        </div>
        <button className="text-gray-400">
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      {isExpanded && (
        <div className="px-5 pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="h-px bg-gray-100 mb-4" />
          
          <div className="space-y-4">
            <div>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Character Profile</p>
              <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
            </div>

            <div>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Key Traits</p>
              <div className="flex flex-wrap gap-2">
                {traits.map((trait, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-50 border border-gray-200 rounded-full text-xs font-semibold text-gray-600">
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}