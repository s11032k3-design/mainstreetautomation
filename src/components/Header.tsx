import { useState } from 'react';
import { Menu, X, Bot, ShieldCheck, User, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, BusinessUser } from '../types';

interface HeaderProps {
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
  currentUser: BusinessUser;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Header({ currentScreen, setScreen, currentUser, onLogout, theme, onToggleTheme }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (screen: Screen, elementId?: string) => {
    setIsOpen(false);
    setScreen(screen);
    if (elementId && screen === 'home') {
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick('home')}
            id="nav-logo"
          >
            <div className="w-8 h-8 bg-[#1A365D] dark:bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-xs group-hover:bg-[#3182CE] transition-colors">
              <div className="w-4 h-4 border-2 border-white rounded-xs flex items-center justify-center">
                <Bot className="h-2.5 w-2.5 text-white" />
              </div>
            </div>
            <span className="font-bold text-xl tracking-tight text-[#1A365D] dark:text-slate-100 group-hover:text-[#3182CE] dark:group-hover:text-blue-400 transition-colors font-sans">
              MainStreet<span className="text-[#3182CE] dark:text-blue-400">Automation</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('home', 'features')}
              className="text-[#1A365D] dark:text-slate-300 hover:text-[#3182CE] dark:hover:text-blue-400 font-medium transition-colors text-sm cursor-pointer"
              id="nav-link-services"
            >
              Services
            </button>
            <button
              onClick={() => handleNavClick('home', 'roi-calculator')}
              className="text-[#1A365D] dark:text-slate-300 hover:text-[#3182CE] dark:hover:text-blue-400 font-medium transition-colors text-sm cursor-pointer"
              id="nav-link-roi"
            >
              ROI Calculator
            </button>
            <button
              onClick={() => handleNavClick('home', 'blog-section')}
              className="text-[#1A365D] dark:text-slate-300 hover:text-[#3182CE] dark:hover:text-blue-400 font-medium transition-colors text-sm cursor-pointer"
              id="nav-link-blog"
            >
              Blog
            </button>
            <button
              onClick={() => handleNavClick('home', 'contact')}
              className="text-[#1A365D] dark:text-slate-300 hover:text-[#3182CE] dark:hover:text-blue-400 font-medium transition-colors text-sm cursor-pointer"
              id="nav-link-contact"
            >
              Contact
            </button>
            {currentUser.isLoggedIn && currentUser.isAdmin && (
              <button
                onClick={() => handleNavClick('admin')}
                className="text-[#3182CE] dark:text-blue-405 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-bold transition-colors text-sm animate-pulse cursor-pointer"
                id="nav-link-admin"
              >
                Admin Dashboard
              </button>
            )}
          </nav>

          {/* Auth & CTA Right side */}
          <div className="hidden md:flex items-center gap-4">
            {/* Dark Mode Toggle Button */}
            <button
              onClick={onToggleTheme}
              className="p-2 text-slate-700 hover:text-[#3182CE] dark:text-slate-300 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer flex items-center justify-center"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              id="theme-toggle-desktop"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-amber-400" />
              ) : (
                <Moon className="h-5 w-5 text-[#1A365D]" />
              )}
            </button>

            {currentUser.isLoggedIn ? (
              <div className="flex items-center gap-3 bg-blue-50/70 dark:bg-slate-800/90 border border-blue-100 dark:border-slate-750 rounded-full px-4 py-1.5" id="user-badge">
                <div className="w-6 h-6 bg-[#3182CE] dark:bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold font-display">
                  {currentUser.ownerName.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-[#1A365D] dark:text-slate-100 leading-none">{currentUser.ownerName}</p>
                  <p className="text-[9px] text-[#3182CE] dark:text-blue-400 font-mono leading-none mt-0.5">{currentUser.businessType}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="ml-2 text-xs text-red-600 hover:text-red-400 dark:text-red-400 dark:hover:text-red-300 font-medium border-l border-slate-200 dark:border-slate-700 pl-2 cursor-pointer py-1 border-0"
                  id="btn-logout"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleNavClick('login')}
                  className={`text-sm font-semibold transition-all px-4 py-2 rounded-xl border border-[#3182CE] text-[#3182CE] hover:bg-blue-50 dark:text-blue-400 dark:border-blue-500/50 dark:hover:bg-slate-800/50`}
                  id="btn-nav-login"
                >
                  Log In
                </button>
              </div>
            )}

            <button
              onClick={() => handleNavClick('home', 'contact')}
              className="px-5 py-2.5 bg-[#1A365D] dark:bg-blue-600 text-white text-sm font-semibold rounded-md hover:bg-opacity-90 shadow-sm transition-all cursor-pointer border-0"
              id="nav-cta-audit"
            >
              Book Free Audit
            </button>
          </div>

          {/* Mobile hamburger icon */}
          <div className="md:hidden flex items-center gap-3">
            {/* Mobile theme toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 text-slate-700 hover:text-[#3182CE] dark:text-slate-350 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer flex items-center justify-center"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              id="theme-toggle-mobile-icon"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-[#1A365D]" />}
            </button>

            {currentUser.isLoggedIn && (
              <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-full font-medium" id="mobile-user">
                {currentUser.ownerName.split(' ')[0]}
              </span>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#1A365D] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer border-0"
              aria-label="Toggle Menu"
              id="btn-mobile-menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-5 pt-3 pb-6 flex flex-col gap-4">
              <button
                onClick={() => handleNavClick('home', 'features')}
                className="text-left py-2.5 text-[#1A365D] dark:text-slate-300 hover:text-[#3182CE] dark:hover:text-blue-400 font-medium transition-colors text-base border-b border-slate-50 dark:border-slate-800 border-0 bg-transparent cursor-pointer"
              >
                Services
              </button>
              <button
                onClick={() => handleNavClick('home', 'roi-calculator')}
                className="text-left py-2.5 text-[#1A365D] dark:text-slate-300 hover:text-[#3182CE] dark:hover:text-blue-400 font-medium transition-colors text-base border-b border-slate-50 dark:border-slate-800 border-0 bg-transparent cursor-pointer"
              >
                ROI Calculator
              </button>
              <button
                onClick={() => handleNavClick('home', 'blog-section')}
                className="text-left py-2.5 text-[#1A365D] dark:text-slate-300 hover:text-[#3182CE] dark:hover:text-blue-400 font-medium transition-colors text-base border-b border-slate-50 dark:border-slate-800 border-0 bg-transparent cursor-pointer"
              >
                Blog
              </button>
              <button
                onClick={() => handleNavClick('home', 'contact')}
                className="text-left py-2.5 text-[#1A365D] dark:text-slate-300 hover:text-[#3182CE] dark:hover:text-blue-400 font-medium transition-colors text-base border-b border-slate-50 dark:border-slate-800 border-0 bg-transparent cursor-pointer"
              >
                Contact
              </button>
              {currentUser.isLoggedIn && currentUser.isAdmin && (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleNavClick('admin');
                  }}
                  className="text-left py-2.5 text-[#3182CE] dark:text-blue-400 hover:text-blue-750 font-bold transition-colors text-base border-b border-slate-50 dark:border-slate-800 border-0 bg-transparent cursor-pointer"
                >
                  Admin Dashboard
                </button>
              )}

              {currentUser.isLoggedIn ? (
                <div className="bg-blue-50/70 dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700 rounded-xl p-3.5 flex flex-col gap-2 mt-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#3182CE] dark:bg-blue-600 rounded-full flex items-center justify-center text-white font-bold font-display">
                      {currentUser.ownerName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1A365D] dark:text-slate-200">{currentUser.ownerName}</p>
                      <p className="text-xs text-[#3182CE] dark:text-blue-400 font-mono">{currentUser.businessType}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onLogout();
                    }}
                    className="text-left text-sm text-red-600 dark:text-red-400 hover:text-red-700 font-medium py-1 mt-1 border-t border-slate-100 dark:border-slate-800 border-0 bg-transparent cursor-pointer"
                  >
                    Logout Account
                  </button>
                </div>
              ) : (
                <div className="mt-2">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      handleNavClick('login');
                    }}
                    className="w-full py-2.5 px-4 text-center text-sm font-bold text-white bg-[#3182CE] dark:bg-blue-600 rounded-xl hover:bg-[#2b71b3] transition-all border-0 cursor-pointer"
                  >
                    Log In
                  </button>
                </div>
              )}

              <button
                onClick={() => handleNavClick('home', 'contact')}
                className="w-full text-center bg-[#1A365D] dark:bg-blue-600 hover:bg-[#3182CE] dark:hover:bg-blue-700 text-white font-medium text-base py-3 rounded-xl transition-all shadow-md mt-2 cursor-pointer border-0"
              >
                Book Free Audit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
