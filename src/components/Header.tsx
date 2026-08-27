import React from 'react';
import { ExternalLink, Sparkles, Video, Wrench, ShieldAlert, Cpu, Palette, BookOpen } from 'lucide-react';
import { APP_LINK } from '../data/tutorials';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  progressPercent: number;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, progressPercent }) => {
  const navItems = [
    { id: 'tutorials-usage', label: 'Cara Pakai Aplikasi (9 Video)', icon: Video },
    { id: 'tutorials-rebrand', label: 'Panduan Rebranding & Hosting (6 Video)', icon: BookOpen },
    { id: 'blank-screen-fix', label: 'Solusi Blank Screen & Hosting', icon: ShieldAlert, badge: 'Solusi Error' },
    { id: 'ugc-ai-studio', label: 'AI UGC Script Studio', icon: Sparkles },
    { id: 'api-key-hub', label: 'Panduan API Key', icon: Cpu },
    { id: 'rebrand-tool', label: 'Kustomisasi Brand', icon: Palette },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white px-4 py-2 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium text-slate-200">
              Aplikasi AI UGC Siap Digunakan &amp; Dipelajari
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-indigo-200 font-mono text-xs">
              Progress Belajar: {progressPercent}% Selesai
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              id="header-direct-app-link"
              href={APP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shadow-xs"
            >
              <span>Buka Aplikasi AI Studio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-slate-900 tracking-tight">
                  UGC AI Studio &amp; Rebranding Academy
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-700 rounded-md border border-indigo-200">
                  v2.0 Full Stack
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Pusat Tutorial Video, Studio Prompt UGC, &amp; Panduan Hosting Bebas Blank Screen
              </p>
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="flex items-center gap-2">
            <button
              id="header-btn-blank-screen-fix"
              onClick={() => setActiveTab('blank-screen-fix')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-colors"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Fix Blank Screen Hosting</span>
              <span className="md:hidden">Fix Error</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <nav className="flex items-center gap-1.5 mt-3 overflow-x-auto pb-1 scrollbar-none text-xs font-medium border-t border-slate-100 pt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-600 text-white font-semibold shadow-xs shadow-indigo-600/30'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 rounded-full text-[9px] font-bold ${
                      isActive ? 'bg-indigo-700 text-white' : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
