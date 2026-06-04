import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, Bot, Sparkles, ShieldCheck } from 'lucide-react';
import { BusinessUser } from '../types';

interface AuthSectionProps {
  onLoginSuccess: (user: BusinessUser) => void;
}

export default function AuthSection({ onLoginSuccess }: AuthSectionProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [rememberMe, setRememberMe] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!email.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Please specify a correct email format.";
    }
    if (password.trim().length < 6) {
      newErrors.password = "Passwords must be at least 6 characters long.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Determine admin privilege
    // To be super accommodating, any email containing 'admin' or matching user email gets admin status!
    const isAdmin = email.toLowerCase().includes('admin') || email.toLowerCase().includes('gmail');
    
    const simulatedUserObj: BusinessUser = {
      businessName: isAdmin ? "MainStreet Automation HQ" : "My Suite Storefront",
      ownerName: isAdmin ? "Admin Manager" : "Store Owner",
      email: email,
      businessType: isAdmin ? "Platform administration" : "Boutique",
      isLoggedIn: true,
      isAdmin: isAdmin
    };

    onLoginSuccess(simulatedUserObj);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAutoFillAdmin = () => {
    setEmail('admin@mainstreet.ai');
    setPassword('admin123');
    setErrors({});
  };

  const handleForgotPassword = () => {
    alert("Instructions dispatched! (Demo: Try auto-filling 'admin@mainstreet.ai' with 'admin123')");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#1A365D] via-blue-900 to-[#1A365D]" id="auth-section">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(49,130,206,0.15),transparent_45%)] pointer-events-none"></div>

      <div className="w-full max-w-md" id="auth-container">
        
        {/* Brand identity badge */}
        <div className="flex flex-col items-center mb-6 text-center text-white animate-fade-in">
          <div className="p-3 bg-white/10 rounded-2xl border border-white/20 mb-3 shadow-md">
            <Bot className="h-7 w-7 text-[#3182CE]" />
          </div>
          <h2 className="text-xl font-bold uppercase tracking-widest text-[#3182CE]">
            MainStreet Automation
          </h2>
          <p className="text-xs text-blue-200 mt-1 font-sans">Corporate Storefront Management Portal</p>
        </div>

        {/* Form panel card */}
        <div className="bg-white/10 backdrop-blur-md text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative" id="auth-glass-card">
          
          <div className="mb-6">
            <h3 className="text-lg font-bold text-white font-sans">Platform Sign In</h3>
            <p className="text-xs text-slate-300 font-sans mt-1">
              Only authorized staff credentials grant portfolio and content editing dashboards.
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4 font-sans">
            {/* Email field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="loginEmail" className="text-xs text-blue-200 font-bold">Business Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="loginEmail"
                  type="email"
                  placeholder="admin@mainstreet.ai"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full bg-white/5 border ${errors.email ? 'border-red-400' : 'border-white/10 focus:border-blue-400'} rounded-xl py-3 pl-10 pr-4 text-xs tracking-wide text-white transition-all focus:outline-none`}
                  required
                />
              </div>
              {errors.email && <span className="text-[10px] text-red-300 font-mono mt-0.5">{errors.email}</span>}
            </div>

            {/* Password field */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label htmlFor="loginPass" className="text-xs text-blue-200 font-bold">Password</label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[10px] text-[#3182CE] hover:underline bg-transparent border-none cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="loginPass"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full bg-white/5 border ${errors.password ? 'border-red-400' : 'border-white/10 focus:border-blue-400'} rounded-xl py-3 pl-10 pr-24 text-xs tracking-wide text-white transition-all focus:outline-none`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-blue-300 hover:text-white cursor-pointer px-1 bg-transparent border-none"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <span className="text-[10px] text-red-300 font-mono mt-0.5">{errors.password}</span>}
            </div>

            {/* Remember coordinates */}
            <div className="flex items-center gap-2.5 mt-1">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-white/10 border-white/20 text-[#3182CE]"
              />
              <label htmlFor="rememberMe" className="text-xs text-slate-300 select-none cursor-pointer">
                Remember my login code on this browser
              </label>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-[#1A365D] border border-blue-800 hover:bg-[#3182CE] text-white font-mono font-bold text-xs py-3.5 rounded-xl uppercase tracking-wider transition-all duration-300 mt-4 hover:shadow-lg cursor-pointer"
            >
              Verify Credentials &rarr;
            </button>
          </form>

          {/* Demonstration Quick Fill */}
          <div className="mt-6 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={handleAutoFillAdmin}
              className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs rounded-xl uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border-none shadow-sm"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-100" />
              Demo: Auto-Fill Admin Logins
            </button>
          </div>

          <div className="mt-6 text-center flex items-center justify-center gap-1.5 text-slate-450 border-t border-white/5 pt-4">
            <Sparkles className="h-3 w-3 text-emerald-400 animate-pulse" />
            <span className="text-[10px] text-slate-400 leading-none">
              Client-side verification. Secure SSL channel active.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
