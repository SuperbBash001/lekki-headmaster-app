"use client";

import Navbar from '@/app/components/Navbar';

export default function Disclaimer() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">Legal Disclaimer</h1>
        
        <div className="space-y-8 text-gray-600 leading-relaxed font-medium text-sm md:text-base">
            
            {/* SECTION 1: GENERAL */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg mb-2">1. Platform Nature</h3>
                <p>
                    Urgent 2K is a <strong>micro-tasking and social rewards platform</strong>. We connect advertisers seeking social media engagement with users willing to perform digital tasks. We act solely as an intermediary to facilitate these exchanges.
                </p>
            </div>

            {/* SECTION 2: NOT A LOTTERY (CRITICAL) */}
            <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                <h3 className="font-bold text-orange-900 text-lg mb-2">2. Not a Lottery or Gambling Site</h3>
                <p className="text-orange-900/80">
                    <strong>Urgent 2K is NOT a gambling platform, lottery, or sports betting site.</strong>
                </p>
                <ul className="list-disc ml-5 mt-3 space-y-2 text-orange-900/80">
                    <li>
                        The "Games" section on our platform (e.g., Spacebar, Spin) are categorized as <strong>Arcade & Skill-Based Games</strong> designed strictly for entertainment purposes.
                    </li>
                    <li>
                        These activities do not fall under the purview of "Lottery" as defined by the National Lottery Regulatory Commission (NLRC).
                    </li>
                    <li>
                        Participation is voluntary and intended for fun. There is no guarantee of profit.
                    </li>
                </ul>
            </div>

            {/* SECTION 3: FINANCIAL DISCLAIMER */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg mb-2">3. Earnings & Payments</h3>
                <p>
                    Any mention of "earnings", "income", or "rewards" refers to voluntary compensation for completed tasks. We do not guarantee a specific income level. Earnings depend entirely on the user's effort and the availability of tasks from third-party advertisers.
                </p>
                <p className="mt-3">
                    We are not a bank or financial institution. Wallet balances are held securely solely for the purpose of platform payouts.
                </p>
            </div>

            {/* SECTION 4: USER RESPONSIBILITY */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg mb-2">4. User Responsibility</h3>
                <p>
                    By using this platform, you acknowledge that you are at least 18 years of age. You agree to provide accurate information and proof of work. Attempting to defraud the system (e.g., submitting fake proof) will result in an immediate and permanent ban without refund.
                </p>
            </div>

            <p className="text-xs text-gray-400 mt-10">Last Updated: January 2026</p>
        </div>
      </div>
    </main>
  );
}