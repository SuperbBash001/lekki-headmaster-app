import './globals.css';
import type { Metadata } from 'next';
import Navbar from './components/Navbar'; // Look in the local components folder
import Footer from './components/Footer'; // Look in the local components folder

export const metadata: Metadata = {
  title: 'Lekki Headmaster | JAMB 2026',
  description: 'Interactive study guide for the 2026 JAMB literature novel.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#6C63FF] selection:text-white bg-[#F8F9FF]">
        <Navbar />
        {/* pt-24 provides room for the fixed navbar */}
        <div className="pt-24 min-h-screen"> 
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}