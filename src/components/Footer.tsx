import { Smartphone, Globe, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-700">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#/about" className="hover:text-blink">About Us</a></li>
              <li><a href="#/careers" className="hover:text-blink">Careers</a></li>
              <li><a href="#/team" className="hover:text-blink">Team</a></li>
              <li><a href="#/terms" className="hover:text-blink blinkit-terms">Blinkit Terms</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-700">Help</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#/help" className="hover:text-blink">Help & Support</a></li>
              <li><a href="#/partner" className="hover:text-blink">Partner with us</a></li>
              <li><a href="#/rider" className="hover:text-blink">Riders</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-700">Consumer Policy</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#/privacy" className="hover:text-blink">Privacy</a></li>
              <li><a href="#/terms" className="hover:text-blink">Terms</a></li>
              <li><a href="#/faq" className="hover:text-blink">FAQs</a></li>
              <li><a href="#/report" className="hover:text-blink">Report</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-700">Get the app</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2"><Smartphone size={16} /> App Store</li>
              <li className="flex items-center gap-2"><Smartphone size={16} /> Google Play</li>
            </ul>
            <h3 className="mb-3 mt-6 text-sm font-bold uppercase tracking-wide text-gray-700">Social</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2"><Send size={16} /> Telegram</li>
              <li className="flex items-center gap-2"><Globe size={16} /> Website</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 items-center rounded-lg bg-blink px-2 font-extrabold text-white">
              blink<span className="text-accent">it</span>
            </div>
            <p className="text-xs text-gray-500">© {new Date().getFullYear()} Blinkit Clone — Built for demo purposes.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
