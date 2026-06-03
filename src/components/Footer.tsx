import { Link } from 'react-router-dom';
import { Mail, ArrowRight, HeartPulse, Coins, Users, Shield, BookOpen, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Brand & Mission Segment */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <span className="font-serif text-3xl font-bold text-white tracking-tight">
              the_Oasis
            </span>
            <p className="text-sm text-stone-400 font-sans leading-relaxed max-w-sm">
              Your Guide to Living Your Best Life. We offer evidence-based educational insights and inspirational guidance to help you foster wellness, master your money, and nurture your home.
            </p>
            <div className="pt-4 text-xs font-mono text-stone-500 uppercase tracking-widest flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              <span>An Editorial Journal of Stewardship</span>
            </div>
          </div>

          {/* Core Categories Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <span className="block text-xs font-mono uppercase text-teal-400 tracking-wider font-semibold mb-4">
                Pillars of Life
              </span>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    id="footer-link-health"
                    to="/category/health-wellness"
                    className="flex items-center hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    <HeartPulse className="w-3.5 h-3.5 mr-2 text-emerald-400" />
                    Health & Wellness
                  </Link>
                </li>
                <li>
                  <Link
                    id="footer-link-finance"
                    to="/category/finance"
                    className="flex items-center hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    <Coins className="w-3.5 h-3.5 mr-2 text-amber-400" />
                    Personal Finance
                  </Link>
                </li>
                <li>
                  <Link
                    id="footer-link-family"
                    to="/category/family"
                    className="flex items-center hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    <Users className="w-3.5 h-3.5 mr-2 text-rose-400" />
                    Family & Parenting
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <span className="block text-xs font-mono uppercase text-stone-400 tracking-wider font-semibold mb-4">
                The Journal
              </span>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    id="footer-link-home"
                    to="/"
                    className="flex items-center hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    <BookOpen className="w-3.5 h-3.5 mr-2 text-stone-500" />
                    Featured Home
                  </Link>
                </li>
                <li>
                  <span className="flex items-center text-stone-500 cursor-not-allowed">
                    <Shield className="w-3.5 h-3.5 mr-2" />
                    Privacy Notice
                  </span>
                </li>
                <li>
                  <span className="flex items-center text-stone-500 cursor-not-allowed">
                    <Clock className="w-3.5 h-3.5 mr-2" />
                    Terms of Use
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Inspirational Note / Subscription Mock Card */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <span className="block text-xs font-mono uppercase text-teal-400 tracking-wider font-semibold">
              Daily Affirmation
            </span>
            <div className="bg-stone-800/50 border border-stone-800 p-5 rounded-xl">
              <p className="text-xs font-serif text-stone-400 italic leading-relaxed">
                "Small, deliberate daily actions compound into a life of peace, meaning, and security. Act with clarity today."
              </p>
              <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-teal-500/80 uppercase">
                <span>The Oasis Affirmation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright notice */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500 font-mono">
          <span>&copy; {currentYear} the_Oasis Editorial Team. All rights reserved.</span>
          <span className="mt-2 sm:mt-0">Designed in harmony with the Google Stitch Principles</span>
        </div>
      </div>
    </footer>
  );
}
