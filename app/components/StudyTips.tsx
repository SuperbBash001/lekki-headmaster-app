"use client";
export function StudyTips() {
const STUDY_TIPS = [
  {
    title: "The 'As Well As' Trap",
    tag: "Grammar",
    desc: "Why JAMB always tests Chapter 6: Subject-verb agreement rules.",
    icon: "✍️"
  },
  {
    title: "Badagry vs. London",
    tag: "Themes",
    desc: "Understanding Bepo's conflict at the Point of No Return.",
    icon: "🌍"
  },
  {
    title: "Character Symbols",
    tag: "Analysis",
    desc: "What the 'Snake in the Roof' actually means for your exam.",
    icon: "🐍"
  }
];

  return (
    <section className="py-20 bg-[#F8F9FF]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-black text-[#1E1E2F]">LitAce Study Lab</h2>
            <p className="text-gray-500">Weekly insights to help you score 300+ in UTME.</p>
          </div>
          <button className="text-[#6C63FF] font-bold text-sm hover:underline">View all tips →</button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {STUDY_TIPS.map((tip, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:-translate-y-2 transition-all">
              <span className="text-3xl mb-4 block">{tip.icon}</span>
              <span className="text-[10px] font-black text-[#6C63FF] uppercase tracking-tighter bg-blue-50 px-2 py-1 rounded-md">{tip.tag}</span>
              <h3 className="text-xl font-bold mt-3 mb-2 text-[#1E1E2F]">{tip.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">{tip.desc}</p>
              <button className="text-xs font-black uppercase text-gray-400 hover:text-[#1E1E2F]">Read Article</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
