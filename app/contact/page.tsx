"use client";
import Navbar from '@/app/components/Navbar';
import { Mail, MessageCircle, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-10 md:pt-20">
      <Navbar />
      <div className="max-w-2xl mx-auto p-6 bg-white shadow-sm mt-4 rounded-2xl border border-gray-100 text-center">
        
        <h1 className="text-3xl font-black text-gray-900 mb-2">Contact Support</h1>
        <p className="text-gray-500 mb-8">Having trouble with a task or withdrawal? We are here to help 24/7.</p>
        
        <div className="grid gap-4">
            {/* Email */}
            <a href="mailto:support@urgent2k.com" className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                <div className="bg-blue-100 p-3 rounded-full text-blue-600"><Mail size={24} /></div>
                <div className="text-left">
                    <h3 className="font-bold text-gray-900">Email Support</h3>
                    <p className="text-sm text-gray-500">theu2kofficial@gmail.com</p>
                </div>
            </a>

            {/* WhatsApp */}
            <a href="https://wa.me/2348000000000" target="_blank" className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition">
                <div className="bg-green-100 p-3 rounded-full text-green-600"><MessageCircle size={24} /></div>
                <div className="text-left">
                    <h3 className="font-bold text-gray-900">WhatsApp Live Chat</h3>
                    <p className="text-sm text-gray-500">+234 800 000 0000</p>
                </div>
            </a>
            
            {/* Office */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl opacity-75">
                <div className="bg-gray-200 p-3 rounded-full text-gray-600"><MapPin size={24} /></div>
                <div className="text-left">
                    <h3 className="font-bold text-gray-900">Head Office</h3>
                    <p className="text-sm text-gray-500">Lagos, Nigeria (Remote First)</p>
                </div>
            </div>
        </div>

      </div>
    </main>
  );
}