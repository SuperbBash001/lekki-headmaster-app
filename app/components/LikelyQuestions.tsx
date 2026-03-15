import { Lock, FileDown, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const FREE_QUESTIONS = [
  {
    id: 1,
    question: "What is the full name of the main character in the novel?",
    answer: "Adewale Bepo ",
    explanation: "The protagonist is the principal of Stardom Schools, often referred to by his surname or his nickname."
  },
  {
    id: 2,
    question: "What is the nickname given to the principal and why?",
    answer: "The Lekki Headmaster ",
    explanation: "The nickname was coined by Mr. Audu based on Bepo’s habit of mimicking the 'Village Headmaster' TV series."
  },
  {
    id: 3,
    question: "To which country did Bepo’s wife relocate, and what is her profession?",
    answer: "United Kingdom (London); Nurse ",
    explanation: "Seri Bepo is a nurse whose high earnings in London create the central 'Japa' temptation for Bepo."
  },
  {
    id: 4,
    question: "What is the central grammar rule discussed in Chapter 6?",
    answer: "Subject-verb agreement with the phrase 'as well as' ",
    explanation: "Phrases like 'as well as' are parenthetical; 'Ade as well as Jide' takes a singular verb ('comes')."
  },
  {
    id: 5,
    question: "What did Ikenna Egbu describe as 'acrobatic' during the assembly?",
    answer: "The landscape of Jos ",
    explanation: "He used this term to describe the layering and dramatic postures of rocks in Plateau State."
  }
];

export default function LikelyQuestions() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-[#1E1E2F] mb-4">Likely UTME Questions</h2>
          <p className="text-gray-500">Master these 5 sample questions from our 120+ Question Bank.</p>
        </div>

        {/* Free Questions List */}
        <div className="space-y-6 mb-12">
          {FREE_QUESTIONS.map((item) => (
            <div key={item.id} className="p-6 rounded-3xl bg-[#F8F9FF] border border-blue-50 border-l-4 border-l-[#6C63FF]">
              <h3 className="font-bold text-[#1E1E2F] mb-3 flex gap-3">
                <span className="text-[#6C63FF]">Q{item.id}.</span> {item.question}
              </h3>
              <div className="bg-white p-4 rounded-2xl">
                <p className="text-sm font-black text-green-600 mb-1 flex items-center gap-2">
                  <CheckCircle2 size={16} /> CORRECT ANSWER
                </p>
                <p className="text-gray-700 font-medium mb-3">{item.answer}</p>
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Expert Explanation</p>
                  <p className="text-sm text-gray-500 italic">{item.explanation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Blurred Premium Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/95 to-transparent z-10" />
          
          <div className="space-y-6 blur-[3px] select-none pointer-events-none">
            <div className="p-6 rounded-3xl bg-gray-50 border border-dashed border-gray-200">
              <h3 className="font-bold text-gray-400">Q6. Why did Bepo dream of the slave museum at the airport?</h3>
            </div>
            <div className="p-6 rounded-3xl bg-gray-50 border border-dashed border-gray-200">
              <h3 className="font-bold text-gray-400">Q7. What was the exact boarding fee reduction at Stardom Schools?</h3>
            </div>
          </div>

          {/* Call to Action Overlay */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-[2.5rem] shadow-2xl border border-gray-100 max-w-sm">
              <div className="bg-[#6C63FF]/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Lock className="text-[#6C63FF]" />
              </div>
              <h3 className="text-xl font-black text-[#1E1E2F] mb-2 font-display">Unlock 120+ Questions</h3>
              <p className="text-gray-500 text-sm mb-6">
                Get full access to every likely JAMB question, chapter-by-chapter analysis, and our CBT answer key.
              </p>
              <Link 
                href="/download" 
                className="w-full py-4 bg-[#6C63FF] text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-[#5a52e0] transition-colors"
              >
                <FileDown size={18} /> Download Master Kit (₦2,000)
              </Link>
              <p className="mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">
                Updated for 2026 Syllabus
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}