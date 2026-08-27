import React, { useState } from 'react';
import { Key, ExternalLink, ShieldCheck, Play, CheckCircle2, Cpu, Lock, Sparkles, Check, Copy } from 'lucide-react';
import { API_KEYS_LIST, USAGE_TUTORIALS } from '../data/tutorials';
import { TutorialVideo } from '../types';

interface ApiKeyHubProps {
  onSelectVideo: (video: TutorialVideo) => void;
}

export const ApiKeyHub: React.FC<ApiKeyHubProps> = ({ onSelectVideo }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-slate-700">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-3">
            <Key className="w-3.5 h-3.5 text-indigo-400" />
            <span>API Key Setup &amp; Keamanan</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Pusat Panduan &amp; Manajemen API Key AI
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Dapatkan dan integrasikan API Key untuk Google Gemini, OpenAI ChatGPT, dan Hugging Face secara aman dengan panduan video tutorial resmi.
          </p>
        </div>
      </div>

      {/* Security Rule Card */}
      <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-4.5 text-xs text-emerald-900 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-emerald-950">
            Prinsip Keamanan API Key:
          </div>
          <p className="text-emerald-800 leading-relaxed">
            Selalu simpan API Key Anda di file <code className="bg-emerald-100 text-emerald-950 px-1.5 py-0.5 rounded font-mono">.env</code> atau konfigurasi backend server Node.js. <strong>Jangan pernah</strong> menuliskan API Key langsung di dalam file frontend/React agar token Anda tidak dapat dicuri oleh pengunjung website.
          </p>
        </div>
      </div>

      {/* API Key Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {API_KEYS_LIST.map((item) => {
          const matchedVideo = USAGE_TUTORIALS.find((v) => v.id === item.videoTutorialId);

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Provider Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-tr ${item.iconColor} text-white flex items-center justify-center font-bold shadow-xs`}>
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>
                      <span className="text-[11px] text-slate-500">{item.provider}</span>
                    </div>
                  </div>
                </div>

                {/* Env Variable Box */}
                <div className="bg-slate-900 text-slate-100 p-2.5 rounded-lg font-mono text-[11px] flex items-center justify-between mb-4">
                  <div className="truncate">
                    <span className="text-indigo-400 font-bold">ENV:</span> {item.envKey}="YOUR_KEY"
                  </div>
                  <button
                    onClick={() => handleCopy(`${item.envKey}="YOUR_KEY_HERE"`, item.id)}
                    className="text-slate-400 hover:text-white"
                  >
                    {copiedKey === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Steps List */}
                <div className="space-y-2 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Langkah Mendapatkan:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {item.steps.map((st, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-bold text-indigo-600 shrink-0">{i + 1}.</span>
                        <span className="leading-snug">{st}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cost Info */}
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
                  <strong className="text-slate-900">Biaya / Kuota:</strong> {item.costInfo}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors text-center"
                >
                  <span>Buka Portal {item.provider}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {matchedVideo && (
                  <button
                    onClick={() => onSelectVideo(matchedVideo)}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-indigo-700" />
                    <span>Tonton Video Tutorial #{matchedVideo.number}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
