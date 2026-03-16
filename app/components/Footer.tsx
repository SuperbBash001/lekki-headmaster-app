import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear(); // Automatically says 2026

  return (
    <footer className="bg-[#1E1E2F] text-white pt-16 pb-8 px-6 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-12 mb-8">
        
        {/* Brand Section */}
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="bg-[#6C63FF] p-1.5 rounded-lg text-white">
              <GraduationCap size={20} />
            </div>
            <span className="font-black text-white tracking-tight text-xl">
              Lit<span className="text-[#6C63FF]">Ace</span>
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The ultimate JAMB 2026 study guide for "The Lekki Headmaster". Stop guessing, start scoring.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-white">Study Resources</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/summary" className="hover:text-[#6C63FF] transition-colors">Chapter Summaries</Link></li>
            <li><Link href="/questions" className="hover:text-[#6C63FF] transition-colors">Likely Questions</Link></li>
            <li><Link href="/characters" className="hover:text-[#6C63FF] transition-colors">Character Analysis</Link></li>
            <li><Link href="/cbt" className="hover:text-[#6C63FF] transition-colors">CBT Practice</Link></li>
            <li><Link href="/themes" className="hover:text-[#6C63FF] transition-colors">Book Theme</Link></li>
            <li><Link href="/quotes" className="hover:text-[#6C63FF] transition-colors">Who Said What (Quotes)</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-white">Support</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/contact" className="hover:text-[#6C63FF] transition-colors">Contact Us</Link></li>
            <li><Link href="/contact" className="hover:text-[#6C63FF] transition-colors">Report an Issue</Link></li>
            <li><a href="https://wa.me/2348069170039" target="_blank" rel="noreferrer" className="hover:text-[#6C63FF] transition-colors">WhatsApp Help</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-white">Legal</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/privacy" className="hover:text-[#6C63FF] transition-colors">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-[#6C63FF] transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>© {2026} Bluesky Technologies. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Not affiliated with JAMB. For educational purposes only.</p>
      </div>
    </footer>
  );
}