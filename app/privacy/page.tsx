export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-black text-[#1E1E2F] mb-8">Terms of Service</h1>
        
        <div className="space-y-6 text-gray-600">
          <section>
            <h2 className="text-xl font-bold text-[#1E1E2F] mb-2">1. Digital Product Policy</h2>
            <p>The LitAce Master Kit is a digital PDF download. Because the product is delivered instantly upon payment, all sales are final and non-refundable.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1E1E2F] mb-2">2. Copyright & Usage</h2>
            <p>This material is for personal study use only. You may not resell, redistribute, or upload this PDF to other websites or WhatsApp groups.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1E1E2F] mb-2">3. Accuracy of Information</h2>
            <p>While our likely questions and summaries are highly researched for the 2026 UTME, LitAce does not guarantee specific exam scores. The guide is a study companion, not a leaked exam paper.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-[#1E1E2F] mb-2">4. Privacy</h2>
            <p>We collect your email and phone number during checkout solely to deliver your PDF and send critical JAMB updates. We will never sell your data.</p>
          </section>
        </div>
      </div>
    </main>
  );
}