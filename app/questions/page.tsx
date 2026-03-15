import LikelyQuestions from '../components/LikelyQuestions';
import Navbar from '../components/Navbar'; // This will stop being grey now!
import Footer from '../components/Footer'; // This too!
export const metadata = {
  title: "120+ Likely Questions",
  description: "Practice the most probable JAMB questions for The Lekki Headmaster. Includes detailed explanations and grammar rules like 'as well as'.",
};

export default function QuestionsPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Add the Navbar here */}
      <Navbar />

      <div className="pt-24"> 
        <LikelyQuestions />
      </div>
      
      <section className="bg-[#F8F9FF] py-16 px-6 border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black text-[#1E1E2F] mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
              <h4 className="font-bold text-[#6C63FF] mb-2">Are these actual JAMB questions?</h4>
              <p className="text-sm text-gray-500">These are highly probable questions based on the 2026 syllabus and the specific themes of 'The Lekki Headmaster'.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50">
              <h4 className="font-bold text-[#6C63FF] mb-2">What's in the Master Kit?</h4>
              <p className="text-sm text-gray-500">The ₦2,000 PDF includes 120+ questions, detailed character analysis, and a full summary of all chapters.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Add the Footer here */}
      <Footer />
    </main>
  );
}