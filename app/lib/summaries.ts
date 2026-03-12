export type ChapterSummary = {
  id: number;
  title: string;
  content: string;
  keyCharacters: string[];
  examQuestions: { q: string; a: string }[];
  studyTip: string;
  themes: string[];
};

export const SUMMARIES: ChapterSummary[] = [
  {
    id: 1,
    title: "The Iron Watchman",
    content: `Chapter 1 introduces Bepo Adewale, the uncompromising Headmaster of Stardom Schools. The chapter opens with Bepo’s ritualistic morning routine—checking his 1980s mechanical watch against the school’s wall clock. This sets the tone for his character: a man obsessed with order and precision in a society that has largely abandoned both. 

We see the "Stardom Standard" in action as late-coming students are disciplined. The major conflict arises when a wealthy parent, Chief Omotola, attempts to "donate" a set of air conditioners in exchange for his son's grade alteration. Bepo’s flat refusal establishes the novel's primary theme: Integrity vs. Materialism. The chapter ends with a sense of foreboding as Chief Omotola threatens to take his influence elsewhere, highlighting the precarious position of private schools that choose ethics over profit.`,
    keyCharacters: ["Bepo Adewale", "Chief Omotola", "Mrs. Ibidun Gloss"],
    themes: ["Integrity", "Discipline", "Social Class"],
    examQuestions: [
      { q: "What does Bepo's mechanical watch symbolize?", a: "His adherence to old-school values and unchanging principles." },
      { q: "Why is Chief Omotola's 'donation' significant?", a: "It represents the subtle way corruption enters the educational system through 'philanthropy'." }
    ],
    studyTip: "Focus on the dialogue between Bepo and Chief Omotola. It highlights the clash between 'New Money' and 'Old Virtue'."
  },
  {
    id: 2,
    title: "The UK Ultimatums",
    content: `The setting shifts from the public sphere of the school to the private, tense atmosphere of Bepo’s home. Through a grainy WhatsApp video call, we meet Seri, Bepo’s wife, who has 'Japa-ed' to the UK. The contrast is stark: Bepo lives in a humid, power-starved Lagos apartment while Seri works double shifts in a cold, lonely London.

Seri represents the 'Japa Syndrome'—the belief that Nigeria is a 'sinking ship' and that staying is a sign of failure. She presents Bepo with an ultimatum: apply for the dependent visa or risk the collapse of their marriage. This chapter humanizes Bepo; he is not just a stern headmaster but a lonely husband struggling to keep his family together without losing his national identity. The chapter explores the psychological toll of migration on families left behind.`,
    keyCharacters: ["Bepo Adewale", "Seri Adewale"],
    themes: ["The Japa Syndrome", "Loneliness", "Marital Conflict"],
    examQuestions: [
      { q: "What is Seri’s main argument for Bepo leaving Nigeria?", a: "That the country offers no future for their children and his integrity 'doesn't pay bills'." },
      { q: "How does the author depict the reality of migration in this chapter?", a: "As a grueling, exhausting experience that creates emotional distance between couples." }
    ],
    studyTip: "Note the descriptions of the 'network lag' during the call—it’s a metaphor for the growing disconnect in their marriage."
  },
  {
    id: 3,
    title: "The Newsletter Fiasco",
    content: `Back at Stardom Schools, the professional pressure on Bepo intensifies. This chapter centers on the production of the school's prestigious 'End of Term' newsletter. Mr. Fafore, the English teacher who landed the job through connections rather than merit, makes a series of embarrassing grammatical blunders in the headline.

The error is discovered after 500 copies are printed. Mrs. Gloss, the MD, is furious because the newsletter is the school's primary marketing tool to 'Lekki parents.' Bepo is forced to decide: cover for his colleague or uphold the 'Stardom Standard.' The tension in the staff room reveals the rot within—staff members who are more interested in office politics than teaching. Bepo ends up staying late to manually correct the errors, showing his self-sacrificing (and perhaps overly-burdened) nature.`,
    keyCharacters: ["Bepo Adewale", "Mr. Fafore", "Mrs. Ibidun Gloss"],
    themes: ["Incompetence", "Nepotism", "Leadership"],
    examQuestions: [
      { q: "What does Mr. Fafore represent in the novel?", a: "The decline of educational quality due to nepotism and lack of passion." },
      { q: "Why is Mrs. Gloss so concerned about the newsletter?", a: "Because Stardom Schools relies on its image to attract wealthy Lekki families." }
    ],
    studyTip: "Compare Bepo's reaction to the error with Mr. Fafore's nonchalant attitude. This is a classic 'character foil' setup."
  }
];