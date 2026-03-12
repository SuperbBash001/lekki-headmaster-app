"use client";
import Navbar from '@/app/components/Navbar';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export default function RulesPage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-10 md:pt-20">
      <Navbar />
      <div className="max-w-2xl mx-auto p-6 bg-white shadow-sm mt-4 rounded-2xl border border-gray-100">
        
        <h1 className="text-3xl font-black text-gray-900 mb-6">Platform Rules</h1>
        
        <div className="space-y-6">
            {/* Rule 1 */}
            <div className="flex gap-4">
                <div className="bg-orange-100 p-3 rounded-full h-fit text-orange-600"><Clock size={24} /></div>
                <div>
                    <h3 className="font-bold text-gray-800">Task Frequency</h3>
                    <p className="text-gray-600 text-sm mt-1">
                        Users are allowed to complete up to <strong>20 tasks per day</strong>. 
                        Trying to bypass this limit or using bots to auto-complete tasks will lead to an immediate ban.
                    </p>
                </div>
            </div>

            {/* Rule 2 */}
            <div className="flex gap-4">
                <div className="bg-red-100 p-3 rounded-full h-fit text-red-600"><AlertTriangle size={24} /></div>
                <div>
                    <h3 className="font-bold text-gray-800">Fake Proofs</h3>
                    <p className="text-gray-600 text-sm mt-1">
                        Submitting fake screenshots or claiming rewards without doing the task is a serious offense. 
                        We manually check withdrawals. If your tasks are fake, your money will be seized.
                    </p>
                </div>
            </div>

            {/* Rule 3 */}
            <div className="flex gap-4">
                <div className="bg-green-100 p-3 rounded-full h-fit text-green-600"><CheckCircle size={24} /></div>
                <div>
                    <h3 className="font-bold text-gray-800">Withdrawals</h3>
                    <p className="text-gray-600 text-sm mt-1">
                        Withdrawals are processed within 24 hours. The minimum withdrawal amount is ₦1,000. 
                        Please ensure your bank details match your profile name.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}