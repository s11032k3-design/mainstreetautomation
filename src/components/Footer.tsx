import { Bot, Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from 'lucide-react';
import { Screen, CompanyContactInfo } from '../types';

interface FooterProps {
  setScreen: (screen: Screen) => void;
  contactInfo?: CompanyContactInfo;
}

const defaultContact: CompanyContactInfo = {
  address: "Main St, Suite 200, Fort Worth, TX",
  email: "growth@mainstreet.ai",
  location: "Fort Worth, TX",
  phone: "+1 (555) 759-4402"
};

export default function Footer({ setScreen, contactInfo }: FooterProps) {
  const info = contactInfo || defaultContact;

  const handleNavClick = (screen: Screen, elId?: string) => {
    setScreen(screen);
    if (elId && screen === 'home') {
      setTimeout(() => {
        const el = document.getElementById(elId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#F8FAFC] text-slate-600 font-sans border-t border-slate-200">
      
      {/* Top Footer Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Info (Size 4 cols) */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-2 cursor-pointer group animate-fade-in" onClick={() => handleNavClick('home')}>
              <div className="p-2 bg-blue-50 text-[#1A365D] rounded-lg border border-blue-100">
                <Bot className="h-5.5 w-5.5 text-[#1A365D]" />
              </div>
              <span className="font-bold text-lg text-slate-900">MainStreet<span className="text-[#3182CE]">Automation</span></span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm font-sans mt-1">
              Custom-crafted AI assistants and missed call response nodes for tailor shops, fashion boutiques, salons, and local storefronts. Outcome first. Hands-free setups.
            </p>

            <div className="flex flex-col gap-2 text-xs text-slate-500 mt-2 font-sans">
              <span className="flex items-center gap-2 text-slate-600">
                <Phone className="h-3.5 w-3.5 text-[#3182CE]" />
                {info.phone} (SMS Enabled)
              </span>
              <span className="flex items-center gap-2 text-slate-600">
                <Mail className="h-3.5 w-3.5 text-[#3182CE]" />
                {info.email}
              </span>
              <span className="flex items-center gap-2 text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-[#3182CE]" />
                {info.address}
              </span>
            </div>

            {/* Social Media Link Icons */}
            <div className="flex items-center gap-2.5 mt-2" id="footer-social-links">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans mr-1">Follow:</span>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-1 px-1.5 bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded transition-all cursor-pointer flex items-center justify-center font-sans font-bold" 
                title="LinkedIn"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-1 px-1.5 bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded transition-all cursor-pointer flex items-center justify-center font-sans font-bold" 
                title="Facebook"
              >
                <Facebook className="h-3.5 w-3.5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-1 px-1.5 bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded transition-all cursor-pointer flex items-center justify-center font-sans font-bold" 
                title="Instagram"
              >
                <Instagram className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links (Size 3 cols) */}
          <div className="md:col-span-3 flex flex-col gap-3.5">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1 font-sans">Engines & Services</h4>
            <button 
              onClick={() => handleNavClick('home', 'features')} 
              className="text-left text-xs text-slate-500 hover:text-[#3182CE] transition-colors cursor-pointer"
            >
              Missed Call Text Back
            </button>
            <button 
              onClick={() => handleNavClick('home', 'features')} 
              className="text-left text-xs text-slate-500 hover:text-[#3182CE] transition-colors cursor-pointer"
            >
              Autopilot Newsletters
            </button>
            <button 
              onClick={() => handleNavClick('home', 'features')} 
              className="text-left text-xs text-slate-500 hover:text-[#3182CE] transition-colors cursor-pointer"
            >
              Google review Booster
            </button>
            <button 
              onClick={() => handleNavClick('home', 'services-detail')} 
              className="text-left text-xs text-slate-500 hover:text-[#3182CE] transition-colors cursor-pointer"
            >
              Local Lead Gen Setup
            </button>
          </div>

          {/* Resources & Utilities (Size 3 cols) */}
          <div className="md:col-span-3 flex flex-col gap-3.5">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1 font-sans">Knowledge Hub</h4>
            <button 
              onClick={() => handleNavClick('home', 'blog-section')} 
              className="text-left text-xs text-slate-500 hover:text-[#3182CE] transition-colors cursor-pointer"
            >
              Resource Articles
            </button>
            <button 
              onClick={() => handleNavClick('home', 'roi-calculator')} 
              className="text-left text-xs text-slate-500 hover:text-[#3182CE] transition-colors cursor-pointer"
            >
              ROI Time Calculator
            </button>
            <button 
              onClick={() => handleNavClick('login')} 
              className="text-left text-xs text-slate-500 hover:text-[#3182CE] transition-colors cursor-pointer"
            >
              Stylist Sign In
            </button>
            <button 
              onClick={() => handleNavClick('home', 'contact')} 
              className="text-left text-xs text-slate-500 hover:text-[#3182CE] transition-colors cursor-pointer"
            >
              Enterprise Consultation
            </button>
          </div>

          {/* Legal Compliance details (Size 2 cols) */}
          <div className="md:col-span-2 flex flex-col gap-3.5">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-1 font-sans">Carrier Regulation</h4>
            <span className="text-[10px] text-slate-500 leading-relaxed font-sans block">
              All automation nodes conform strictly to TCPA & A2P 10DLC registration laws. STOP and HELP SMS directives are auto-supported by default.
            </span>
          </div>

        </div>
      </div>

      {/* Bottom Sub-footer */}
      <div className="bg-white text-[10px] font-bold text-slate-400 border-t border-slate-200 uppercase tracking-widest shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="font-sans leading-none">&copy; 2026 MainStreet Automation. All rights reserved.</span>
          <div className="flex gap-4 font-sans leading-none">
            <span className="hover:text-[#3182CE] transition-colors cursor-pointer">Carrier Rules</span>
            <span className="hover:text-[#3182CE] transition-colors cursor-pointer">Terms</span>
            <span className="hover:text-[#3182CE] transition-colors cursor-pointer">Privacy</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
