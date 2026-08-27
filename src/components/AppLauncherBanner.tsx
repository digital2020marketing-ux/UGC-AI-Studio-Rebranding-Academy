import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Sparkles, MonitorPlay, ChevronDown, ChevronUp } from 'lucide-react';
import { APP_LINK } from '../data/tutorials';

export const AppLauncherBanner: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(APP_LINK);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-indigo-900/50 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI Studio UGC Application Portal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
            Aplikasi AI UGC Generator &amp; Blueprint Studio
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Akses langsung aplikasi utama di Google AI Studio untuk merancang skrip hook, reference moodboard, generate visual karakter konsisten, dan video promosi viral.
          </p>

          {/* Quick specs pill row */}
          <div className="flex flex-wrap gap-2 mt-4 text-xs font-medium text-slate-300">
            <span className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700">
              ⚡ Model: Gemini 3.7 Flash
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700">
              🎬 15 Video Tutorial Lengkap
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700">
              🛠️ Ready for cPanel &amp; Node.js Hosting
            </span>
            <span className="px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-700/50 text-emerald-300">
              ✅ Subpath BASE_PATH Anti Blank-Screen
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
          <a
            id="btn-open-app-live"
            href={APP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center"
          >
            <span>Buka Aplikasi di AI Studio</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <div className="flex gap-2">
            <button
              id="btn-copy-app-link"
              onClick={handleCopy}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Link Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-400" />
                  <span>Salin Link App</span>
                </>
              )}
            </button>

            <button
              id="btn-toggle-embed"
              onClick={() => setShowEmbed(!showEmbed)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              <MonitorPlay className="w-4 h-4 text-indigo-400" />
              <span>{showEmbed ? 'Tutup Preview' : 'Preview App'}</span>
              {showEmbed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Embedded Live Frame Preview */}
      {showEmbed && (
        <div className="mt-6 pt-6 border-t border-slate-800">
          <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
            <span>Live Iframe Preview (AI Studio Application)</span>
            <a
              href={APP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 underline flex items-center gap-1"
            >
              Buka tab baru jika iframe dicegah browser <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="w-full h-[520px] rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-inner">
            <iframe
              src={APP_LINK}
              title="AI Studio App Preview"
              className="w-full h-full border-0"
              allow="camera; microphone; clipboard-write; clipboard-read"
            />
          </div>
        </div>
      )}
    </section>
  );
};
