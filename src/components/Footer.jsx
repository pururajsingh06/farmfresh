import { Sprout, Globe, Share2, Mail, Heart } from 'lucide-react';

export default function Footer({ currentView, setCurrentView }) {
  const handleLinkClick = (id, type) => {
    if (type === 'view') {
      setCurrentView(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentView('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, currentView !== 'home' ? 100 : 0);
    }
  };

  const socialLinks = [
    { icon: Globe, href: '#', label: 'Website' },
    { icon: Share2, href: '#', label: 'Share' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
          {/* Logo & Pitch */}
          <div className="md:col-span-2 space-y-4">
            <div 
              onClick={() => handleLinkClick('home', 'view')}
              className="flex items-center space-x-2.5 cursor-pointer group w-fit"
            >
              <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-all duration-300">
                <Sprout className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                EcoNourish
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Bridging the gap between the farm and the fork. Enabling complete transparency, traceability, and building trust for a sustainable food future.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-slate-800 transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">
              Platform
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleLinkClick('home', 'view')}
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('features', 'scroll')}
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('dashboard', 'view')}
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Dashboard (QR Generator)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about', 'scroll')}
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Resources */}
          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => handleLinkClick('stories', 'scroll')}
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Farmer Stories
                </button>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright & Sign off */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 space-y-4 sm:space-y-0">
          <p className="text-xs text-slate-500">
            Copyright © 2026 EcoNourish. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" /> for farm-to-shelf traceability.
          </p>
        </div>
      </div>
    </footer>
  );
}
