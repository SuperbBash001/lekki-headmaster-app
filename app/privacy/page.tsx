"use client";
import Navbar from '@/app/components/Navbar';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-10 md:pt-20">
      <Navbar />
      <div className="max-w-2xl mx-auto p-8 bg-white shadow-sm mt-4 rounded-2xl border border-gray-100">
        <h1 className="text-2xl font-black text-gray-900 mb-6">Privacy Policy</h1>
        
        <div className="prose text-sm text-gray-600 space-y-4">
            <p><strong>Last Updated: January 2026</strong></p>
            <p>At Urgent 2K, we value your privacy. This policy explains how we handle your data.</p>
            
            <h3 className="font-bold text-gray-900 text-lg">1. Information We Collect</h3>
            <p>We collect basic profile information (Email, Username) and demographic data (Age, Location, Interests) that you voluntarily provide to match you with relevant tasks.</p>

            <h3 className="font-bold text-gray-900 text-lg">2. How We Use Data</h3>
            <p>We do NOT sell your personal email or phone number. We share <strong>anonymized</strong> demographic data with advertisers (e.g., "We have 500 users in Lagos") to secure better campaigns for you.</p>

            <h3 className="font-bold text-gray-900 text-lg">3. Security</h3>
            <p>Your data is stored securely using industry-standard encryption. Payments are processed manually to ensure safety.</p>

            <h3 className="font-bold text-gray-900 text-lg">4. Contact</h3>
            <p>If you have questions, please contact us at support@urgent2k.com.</p>
        </div>
      </div>
    </main>
  );
}