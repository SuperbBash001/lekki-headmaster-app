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
  },
  {
    id: 4,
    title: "A Case of Visa Denied",
    content: `The focus shifts to the hurdles of migration. Bepo receives a call from Mrs. Ignatius, whose family's relocation plans were shattered. During visa processing, a mandatory DNA test revealed her husband was not the biological father of one of their children, leading to a destroyed marriage and denied visa. This subplot highlights the devastating personal secrets the 'Japa' process can uncover.`,
    keyCharacters: ["Bepo Adewale", "Mrs. Ignatius", "Mr. Ignatius"],
    themes: ["Migration/Japa", "Family Secrets", "Deception"],
    examQuestions: [
      { q: "What event halts the Ignatius family's relocation plans?", a: "A mandatory DNA test for the visa application revealed a paternity secret, ruining the marriage." },
      { q: "What is the broader significance of the Ignatius subplot?", a: "It illustrates how the grueling migration process can expose devastating, hidden personal secrets." }
    ],
    studyTip: "Analyze how the 'Japa' syndrome acts as a catalyst for revealing hidden truths in the narrative."
  },
  {
    id: 5,
    title: "Snake in the Roof",
    content: `A physical crisis occurs when a snake is found in the school roof. This serves as a metaphor for hidden dangers—whether venomous staff gossip or structural neglect. It forces management to reevaluate safety. For Bepo, it recalls unethical ritualistic practices he saw at Beesway Group of School, reinforcing his belief in schools as sanctuaries of logic.`,
    keyCharacters: ["Bepo Adewale", "School Management", "Stardom Staff"],
    themes: ["Hidden Dangers", "Institutional Neglect", "Superstition vs. Logic"],
    examQuestions: [
      { q: "What does the snake in the roof symbolize?", a: "It is a metaphor for hidden dangers, representing both toxic staff gossip and institutional/structural neglect." },
      { q: "How does the snake incident connect to Bepo's past?", a: "It reminds him of the unethical, ritualistic practices he witnessed at Beesway Group of School." }
    ],
    studyTip: "Pay attention to the author's use of animals as metaphors for human behavior and institutional decay."
  },
  {
    id: 6,
    title: "Ade as Well as Jide: COMES vs. COME",
    content: `This chapter addresses pedagogical integrity. Mr. Fafore, the English teacher, is accused by an arrogant parent of teaching incorrect grammar. The parent insists the verb should be plural ('come'), but Fafore correctly taught the singular ('comes') because 'as well as Jide' is parenthetical. Bepo courageously intervenes to vindicate Fafore against the MD's initial order to dismiss him.`,
    keyCharacters: ["Bepo Adewale", "Mr. Fafore", "The Arrogant Parent", "The MD"],
    themes: ["Pedagogical Integrity", "Class and Status", "Courage"],
    examQuestions: [
      { q: "What specific grammar rule causes the conflict?", a: "The use of singular verbs with parenthetical phrases like 'as well as'." },
      { q: "How does Bepo demonstrate integrity in this chapter?", a: "He defends the truth and his colleague against a wealthy parent and the MD, prioritizing academic correctness over business interests." }
    ],
    studyTip: "Contrast the MD's reaction to the wealthy parent with Bepo's reaction to highlight the conflict between academic integrity and running a school as a business."
  },
  {
    id: 7,
    title: "Ritualists",
    content: `The local community is gripped by rumors of ritualistic activities, leading to widespread fear. This chapter explores the impact of superstition on the educational environment. Bepo works to maintain order and rational discourse, guiding the community through the fog of societal panic.`,
    keyCharacters: ["Bepo Adewale", "The Local Community"],
    themes: ["Superstition", "Fear", "Rationality"],
    examQuestions: [
      { q: "How do the rumors of ritualists affect the school?", a: "They create widespread panic and fear, allowing superstition to disrupt the educational environment." },
      { q: "What role does Bepo play during the community crisis?", a: "He acts as the voice of reason, attempting to maintain order and rational thought." }
    ],
    studyTip: "Consider how Bepo's commitment to logic serves as an anchor for his students and colleagues during times of societal panic."
  },
  {
    id: 8,
    title: "Missions Unaccomplished",
    content: `Bepo reflects on professional failures, specifically a failed attempt to start his own school with a colleague that collapsed due to financial hurdles. This failure adds to his anxiety: if he leaves Nigeria now, will his 'mission' at Stardom also remain unaccomplished?`,
    keyCharacters: ["Bepo Adewale", "Former Colleague"],
    themes: ["Failure", "Purpose", "Anxiety over Leaving"],
    examQuestions: [
      { q: "What past professional failure haunts Bepo?", a: "A failed attempt to start his own school alongside a colleague due to financial difficulties." },
      { q: "How does his past failure influence his feelings about the 'Japa' wave?", a: "It fuels his anxiety that migrating now would mean leaving another mission (shaping Stardom's students) unaccomplished." }
    ],
    studyTip: "Connect Bepo's internal conflict here with the overarching dilemma of the novel: the choice between seeking personal success abroad and creating purposeful impact at home."
  },
  {
    id: 9,
    title: "Laughing Waterfalls",
    content: `The school organizes an excursion to Ikogosi Warm Springs ('Laughing Waterfalls'). This trip provides symbolic respite and reflection. The natural beauty of Nigeria serves as a silent argument for staying, reminding Bepo of the 'acrobatic beauty' Ikenna Egbu spoke of previously.`,
    keyCharacters: ["Bepo Adewale", "Students", "Ikenna Egbu (Mentioned)"],
    themes: ["Nature", "National Pride", "Reflection"],
    examQuestions: [
      { q: "What is the symbolic significance of the trip to Ikogosi Warm Springs?", a: "It offers a peaceful respite and showcases Nigeria's beauty, acting as a silent, emotional argument for Bepo to stay." },
      { q: "Whose words are recalled by Bepo during the excursion?", a: "Ikenna Egbu's words regarding the 'acrobatic beauty' of the country." }
    ],
    studyTip: "Analyze how the serene physical setting of the warm springs directly contrasts with the urban stress of Lagos and the bureaucratic nightmare of migration."
  },
  {
    id: 10,
    title: "Passport Pains",
    content: `Bepo confronts the grueling process of obtaining travel documents. Through accounts of systemic inefficiency at the immigration office, the author highlights bureaucratic hurdles that make leaving as painful as staying. Bepo’s hesitation to renew his passport represents his subconscious desire to stay.`,
    keyCharacters: ["Bepo Adewale", "Immigration Officials"],
    themes: ["Bureaucracy", "Systemic Inefficiency", "Internal Conflict"],
    examQuestions: [
      { q: "What does Bepo's experience at the immigration office reveal?", a: "It exposes extreme systemic inefficiency and the frustrating bureaucratic hurdles Nigerian citizens face." },
      { q: "What psychological meaning is attributed to Bepo's hesitation to renew his passport?", a: "It is a physical manifestation of his subconscious desire to remain in Nigeria." }
    ],
    studyTip: "Examine the irony presented in this chapter: the process of trying to escape a difficult system is itself overwhelmingly difficult."
  },
  {
    id: 11,
    title: "Point of No Return",
    content: `Students visit the Black Heritage Museum in Badagry. Standing at the 'Point of No Return,' Bepo is struck by parallels between historical slavery and modern migration. He reflects on how both involve a severance of heritage and identity, viewing his potential relocation as an 'exile' rather than an escape.`,
    keyCharacters: ["Bepo Adewale", "Students"],
    themes: ["History", "Identity", "Migration as Exile"],
    examQuestions: [
      { q: "What historical tragedy does Bepo compare to modern migration while in Badagry?", a: "The transatlantic slave trade." },
      { q: "How does Bepo's perspective on 'Japa' shift during the museum visit?", a: "He begins to view relocation as a severance of identity and a form of exile, rather than simply an escape for a better life." }
    ],
    studyTip: "This is a pivotal chapter for thematic analysis. Be prepared to write about the metaphor comparing the modern brain drain to historical slavery."
  },
  {
    id: 12,
    title: "The Grand Farewell",
    content: `The school organizes a farewell with cultural performances like the 'Canoe Dance'. The MD gives a touching speech and presents Bepo with a $10,000 cheque. Bepo heads to the airport, haunted by nightmares of the slave trade and the gratitude of his students.`,
    keyCharacters: ["Bepo Adewale", "The MD", "Students"],
    themes: ["Gratitude", "Departure", "Guilt"],
    examQuestions: [
      { q: "What significant parting gift does the MD give Bepo?", a: "A cheque for $10,000." },
      { q: "What plagues Bepo's mind as he heads toward the airport?", a: "He is haunted by nightmares of the slave trade and overwhelmed by the gratitude of the students he is leaving behind." }
    ],
    studyTip: "Notice how the massive financial allure of the $10,000 cheque is placed in direct tension with Bepo's emotional guilt and historical reflections."
  },
  {
    id: 13,
    title: "Dawn",
    content: `In a dramatic twist, Bepo returns to the school on Monday morning, declaring he 'cannot abandon his mission' to shape Nigerian youth. The novel ends with 'Dawn,' symbolizing a new beginning where Bepo chooses vocational purpose over the economic allure of the UK.`,
    keyCharacters: ["Bepo Adewale", "Students", "School Staff"],
    themes: ["Purpose", "Patriotism", "Sacrifice"],
    examQuestions: [
      { q: "What is the climax and resolution of Bepo's migration dilemma?", a: "He abandons his flight at the airport and returns to the school, choosing to stay in Nigeria to shape its youth." },
      { q: "What does the title 'Dawn' symbolize in the final chapter?", a: "A new beginning, representing Bepo's renewed commitment to his vocational purpose over economic migration." }
    ],
    studyTip: "Evaluate the ending: Does Bepo's decision represent a triumph of purpose or a tragic sacrifice of a better life? Use evidence from his internal monologues to support your stance."
  }
];