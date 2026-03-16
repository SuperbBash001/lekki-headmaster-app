import { Mail, MessageCircle, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-black text-[#1E1E2F] mb-6">We're Here to Help</h1>
        <p className="text-xl text-gray-500 mb-12">Having trouble with your download or need JAMB advice? Reach out to the LitAce team.</p>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* WhatsApp Card */}
          <a href="https://wa.me/2348069170039" target="_blank" rel="noreferrer" className="bg-[#E8F8F5] p-8 rounded-3xl flex flex-col items-center hover:scale-105 transition-transform">
            <MessageCircle size={40} className="text-[#00BFA5] mb-4" />
            <h3 className="text-xl font-bold text-[#1E1E2F] mb-2">WhatsApp Support</h3>
            <p className="text-sm text-gray-600">Fastest response time.</p>
          </a>

          {/* Email Card */}
          <a href="mailto:superbbash001@gmail.com" className="bg-[#F3F0FF] p-8 rounded-3xl flex flex-col items-center hover:scale-105 transition-transform">
            <Mail size={40} className="text-[#6C63FF] mb-4" />
            <h3 className="text-xl font-bold text-[#1E1E2F] mb-2">Email Us</h3>
            <p className="text-sm text-gray-600">For business or feedback.</p>
          </a>
        </div>
      </div>
    </main>
  );
}