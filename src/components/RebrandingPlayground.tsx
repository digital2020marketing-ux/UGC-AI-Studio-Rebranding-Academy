import React, { useState } from 'react';
import { Palette, Sparkles, Copy, Check, Eye, Code2, Layers, BookOpen } from 'lucide-react';
import { REBRANDING_TUTORIALS } from '../data/tutorials';
import { TutorialVideo } from '../types';

interface RebrandingPlaygroundProps {
  onSelectVideo: (video: TutorialVideo) => void;
}

export const RebrandingPlayground: React.FC<RebrandingPlaygroundProps> = ({ onSelectVideo }) => {
  const [appName, setAppName] = useState('UGC Viral Studio AI');
  const [appTagline, setAppTagline] = useState('Platform Pembuat Video Promosi & Hook AI Otomatis');
  const [authorName, setAuthorName] = useState('Dede Hery Studio');
  const [themeColor, setThemeColor] = useState('indigo');
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  const colors = [
    { id: 'indigo', name: 'Indigo Modern', bg: 'bg-indigo-600', text: 'text-indigo-600' },
    { id: 'emerald', name: 'Emerald Growth', bg: 'bg-emerald-600', text: 'text-emerald-600' },
    { id: 'rose', name: 'Rose Vibrant', bg: 'bg-rose-600', text: 'text-rose-600' },
    { id: 'amber', name: 'Amber Luxury', bg: 'bg-amber-600', text: 'text-amber-600' },
    { id: 'cyan', name: 'Cyber Cyan', bg: 'bg-cyan-600', text: 'text-cyan-600' },
  ];

  const metadataJsonCode = `{
  "name": "${appName}",
  "description": "${appTagline}",
  "requestFramePermissions": [],
  "majorCapabilities": [
    "MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"
  ]
}`;

  const indexHtmlCode = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${appName} - ${appTagline}</title>
    <meta name="description" content="${appTagline} oleh ${authorName}" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

  const copyCode = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFile(id);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-900 via-indigo-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-violet-800/40">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs font-semibold mb-3">
            <Palette className="w-3.5 h-3.5 text-violet-400" />
            <span>Rebranding Customizer Studio</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Kustomisasi Brand &amp; Identitas Aplikasi Anda
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Ubah nama brand, slogan, warna tema, dan kontak kreator Anda. Dapatkan file konfigurasi siap pakai untuk ditimpa ke dalam kode project.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Editor */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Palette className="w-4 h-4 text-indigo-600" />
            <span>Pengaturan Identitas Brand</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Nama Aplikasi / Brand</label>
              <input
                type="text"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="Nama Brand Anda"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-hidden focus:border-indigo-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Tagline &amp; Deskripsi Singkat</label>
              <input
                type="text"
                value={appTagline}
                onChange={(e) => setAppTagline(e.target.value)}
                placeholder="Slogan atau deskripsi aplikasi"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-hidden focus:border-indigo-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Nama Author / Agensi</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Nama Anda atau Agensi"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-hidden focus:border-indigo-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1.5">Skema Warna Utama</label>
              <div className="flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setThemeColor(c.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                      themeColor === c.id
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${c.bg}`}></span>
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview Card */}
        <div className="bg-slate-950 text-white rounded-2xl border border-slate-800 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-indigo-400">
                <Eye className="w-3.5 h-3.5" /> Live Brand Card Preview
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                Brand: {appName}
              </span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-white tracking-tight">{appName}</h4>
                  <p className="text-xs text-slate-400">{authorName}</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3">
                {appTagline}
              </p>

              <div className="flex items-center gap-2 pt-2">
                <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-semibold">
                  ⚡ AI Powered
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                  🚀 Ready Production
                </span>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 border-t border-slate-900 pt-3">
            Tonton video tutorial <strong className="text-slate-200">#2 Edit App</strong> untuk panduan visual mengganti file secara langsung di code editor.
          </div>
        </div>
      </div>

      {/* Generated Code Files */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <Code2 className="w-4 h-4 text-indigo-600" />
          <span>File Konfigurasi yang Perlu Diupdate Saat Rebranding</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          {/* metadata.json */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-900 font-mono">1. /metadata.json</span>
                <button
                  onClick={() => copyCode(metadataJsonCode, 'metadata')}
                  className="text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  {copiedFile === 'metadata' ? 'Tersalin!' : 'Salin Kode'}
                </button>
              </div>
              <pre className="bg-slate-900 text-slate-200 p-3 rounded-lg font-mono text-[11px] overflow-x-auto">
                {metadataJsonCode}
              </pre>
            </div>
          </div>

          {/* index.html */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-900 font-mono">2. /index.html</span>
                <button
                  onClick={() => copyCode(indexHtmlCode, 'indexhtml')}
                  className="text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  {copiedFile === 'indexhtml' ? 'Tersalin!' : 'Salin Kode'}
                </button>
              </div>
              <pre className="bg-slate-900 text-slate-200 p-3 rounded-lg font-mono text-[11px] overflow-x-auto">
                {indexHtmlCode}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
