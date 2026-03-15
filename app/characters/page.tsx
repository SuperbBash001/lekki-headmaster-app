"use client";

import { ShieldAlert, Star, Heart, Brush, Cross, Feather, AlertTriangle, BookCheck,Users, UserPlus } from 'lucide-react';

const CHARACTERS = [
  {
    name: "Mr. Adewale Bepo",
    role: "The Lekki Headmaster",
    traits: ["Empathetic", "Principled", "Conflicted"],
    significance: "The protagonist who embodies the struggle between professional passion in Nigeria and the allure of the UK.",
    color: "border-[#6C63FF]",
    icon: <ShieldAlert className="text-[#6C63FF]" size={32} />
  },
  {
    name: "Mrs. Ibidun Gloss",
    role: "Managing Director",
    traits: ["Shrewd", "Business-driven", "Pragmatic"],
    significance: "Represents the commercialization of education and the 'glossy' facade of private institutions.",
    color: "border-[#FFD166]",
    icon: <Star className="text-[#FFD166]" size={32} />
  },
  {
    name: "Mrs. Seri Bepo",
    role: "Spouse / Nurse",
    traits: ["Ambitious", "Emotional", "Pragmatic"],
    significance: "Bepo’s wife whose migration to the UK creates the central conflict of family separation.",
    color: "border-[#FF4D4D]",
    icon: <Heart className="text-[#FF4D4D]" size={32} />
  },
  {
    name: "Mr. Audu",
    role: "Fine Arts Teacher",
    traits: ["Humorous", "Observant", "Critical"],
    significance: "The social critic who coined the nickname 'The Lekki Headmaster' and mocks the 'Japa' obsession.",
    color: "border-[#00C2FF]",
    icon: <Brush className="text-[#00C2FF]" size={32} />
  },
  {
    name: "Mr. Ope Wande",
    role: "Physics Teacher / Pastor",
    traits: ["Moral", "Observant", "Consoling"],
    significance: "Provides spiritual support and represents the moral compass for the staff.",
    color: "border-gray-400",
    icon: <Cross className="text-gray-400" size={32} />
  },
  {
    name: "Ikenna Egbu",
    role: "SSS 1 Student / Poet",
    traits: ["Patriotic", "Eloquent", "Youthful"],
    significance: "His poem 'Our Pride' represents the hope and patriotism of the younger Nigerian generation.",
    color: "border-green-500",
    icon: <Feather className="text-green-500" size={32} />
  },
  {
    name: "Chief Didi Ogba",
    role: "The Controversial Parent",
    traits: ["Wealthy", "Ex-convict", "Influence-seeking"],
    significance: "An embezzler whose past highlights the themes of social class and the questionable sources of wealth in Lekki.",
    color: "border-slate-800",
    icon: <Users className="text-slate-800" size={32} />
  },
  {
    name: "Jide",
    role: "The Mentee / Ward",
    traits: ["Diligent", "Determined", "Respectful"],
    significance: "Represents the direct impact of Bepo's mentorship and the future generation Bepo chooses to stay and build.",
    color: "border-pink-400",
    icon: <UserPlus className="text-pink-400" size={32} />
  },
  {
    name: "Mrs. Ignatius",
    role: "The Tragic Parent",
    traits: ["Desperate", "Scandalized"],
    significance: "Her failed Japa attempt due to a DNA test serves as a cautionary tale for the characters.",
    color: "border-orange-500",
    icon: <AlertTriangle className="text-orange-500" size={32} />
  },
  {
    name: "Mr. Fafore",
    role: "English Teacher",
    traits: ["Pedantic", "Strict", "Old-school"],
    significance: "Highlights pedagogical integrity; his grammar dispute with a parent emphasizes school standards.",
    color: "border-indigo-500",
    icon: <BookCheck className="text-indigo-500" size={32} />
  }
];

export default function CharactersPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FF] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h1 className="text-5xl font-black text-[#1E1E2F] mb-4">Dramatis Personae</h1>
          <p className="text-gray-500 text-lg">Master the characters of "The Lekki Headmaster" for your JAMB exam.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CHARACTERS.map((char, i) => (
            <div key={i} className={`bg-white p-8 rounded-[2.5rem] border-t-8 ${char.color} shadow-sm hover:shadow-xl transition-all duration-300`}>
              <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {char.icon}
              </div>
              <h2 className="text-2xl font-black text-[#1E1E2F] mb-1">{char.name}</h2>
              <p className="text-[#6C63FF] font-bold text-sm mb-6 uppercase tracking-widest">{char.role}</p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase mb-2">Key Traits</h4>
                  <div className="flex flex-wrap gap-2">
                    {char.traits.map(trait => (
                      <span key={trait} className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-600">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase mb-2">JAMB Significance</h4>
                  <p className="text-sm text-gray-500 leading-relaxed italic">"{char.significance}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}