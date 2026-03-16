import { CheckCircle, ShieldCheck } from 'lucide-react';

export default function DownloadPage() {
  const benefits = [
    "Full Chapter 1-20 Simplified Summaries",
    "120+ Likely UTME Questions & Answers",
    "Deep-dive Character Analysis (Chief Ogba, Bepo, etc.)",
    "Grammar Traps Explained (e.g., The 'As well as' rule)",
    "Instant PDF Delivery to your device"
  ];

  return (
    <main className="min-h-screen bg-[#F8F9FF] pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Value Proposition */}
        <div>
          <span className="text-[#6C63FF] font-black tracking-widest uppercase text-sm mb-4 block">Official Study Guide</span>
          <h1 className="text-5xl font-black text-[#1E1E2F] leading-tight mb-6">
            Secure Your 300+ in Use of English
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Get the ultimate LitAce Master Kit for "The Lekki Headmaster" and stop guessing what JAMB will set this year.
          </p>
          
          <ul className="space-y-4 mb-8">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                <CheckCircle className="text-[#6C63FF]" size={20} />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: The Checkout Card */}
        <div className="bg-white p-8 rounded-[2rem] shadow-2xl border border-gray-100 text-center">
          <div className="bg-green-50 text-green-700 font-bold px-4 py-2 rounded-full inline-block text-sm mb-6">
            Available for Instant Download
          </div>
          
          <h2 className="text-4xl font-black text-[#1E1E2F] mb-2">₦2,000</h2>
          <p className="text-sm text-gray-500 mb-8">One-time payment. Yours forever.</p>

          {/* YOUR PAYSTACK LINK GOES HERE */}
          <a 
            href="https://paystack.shop/pay/h8mast42y8" 
            className="block w-full bg-[#1E1E2F] text-white py-4 rounded-2xl font-black text-lg hover:bg-[#6C63FF] transition-colors mb-4 shadow-lg"
          >
            Pay Securely with Paystack
          </a>

          <div className="flex justify-center items-center gap-2 text-sm text-gray-400 mt-6">
            <ShieldCheck size={16} />
            <span>Payments secured by Paystack</span>
          </div>
        </div>

      </div>
    </main>
  );
}