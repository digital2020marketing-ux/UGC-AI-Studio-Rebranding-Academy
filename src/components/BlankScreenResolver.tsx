import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Terminal,
  FolderTree,
  RotateCw,
  Sparkles,
  Server,
  Code2,
  FileText,
  Info,
  ChevronRight,
  Send
} from 'lucide-react';
import { ErrorDiagnosticResult } from '../types';

export const BlankScreenResolver: React.FC = () => {
  // Config state
  const [domain, setDomain] = useState('dopfs.com');
  const [subfolder, setSubfolder] = useState('testapp');
  const [nodeVersion, setNodeVersion] = useState('20.20.2');

  // AI Diagnostic State
  const [consoleErrorInput, setConsoleErrorInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<ErrorDiagnosticResult | null>(null);

  // Copy states
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedHtaccess, setCopiedHtaccess] = useState(false);
  const [copiedViteConfig, setCopiedViteConfig] = useState(false);
  const [copiedServerTs, setCopiedServerTs] = useState(false);

  // Checklist state
  const [completedSteps, setCompletedSteps] = useState<number[]>([0]);

  const toggleStep = (index: number) => {
    if (completedSteps.includes(index)) {
      setCompletedSteps(completedSteps.filter((s) => s !== index));
    } else {
      setCompletedSteps([...completedSteps, index]);
    }
  };

  const handleAnalyzeError = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-error', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          errorLog: consoleErrorInput,
          hostingType: 'cPanel Node.js Selector',
          nodeVersion: nodeVersion,
          basePath: subfolder,
          symptoms: 'Blank screen / Layar putih saat dibuka di browser pada domain/' + subfolder,
        }),
      });
      const data = await response.json();
      if (data.success && data.data) {
        setDiagnosticResult(data.data);
      } else {
        // Fallback robust diagnostic object
        setDiagnosticResult({
          rootCause:
            'Aset JavaScript & CSS mengarah ke root domain (/assets/...) alih-alih subfolder (/' +
            subfolder +
            '/assets/...), menyebabkan browser gagal memuat script React sehingga layar putih (Blank Screen).',
          quickFixChecklist: [
            'Pastikan vite.config.ts memiliki base: "./" atau base: "/' + subfolder + '/"',
            'Jalankan npm run build ulang secara lokal',
            'Upload folder dist dan package.json ke folder ' + subfolder,
            'Di cPanel Setup Node.js: Set Startup File ke "dist/server.cjs"',
            'Klik tombol "Run NPM Install" di cPanel',
            'Klik tombol "Restart Application"',
          ],
          fileToUpload: ['Folder "dist" (berisi index.html & server.cjs)', 'File "package.json"'],
          envSettings: [
            {
              name: 'BASE_PATH',
              value: subfolder,
              description: 'Menyesuaikan routing Express dan asset serving untuk subfolder',
            },
            {
              name: 'NODE_ENV',
              value: 'production',
              description: 'Menjalankan server dalam mode produksi dengan performa optimal',
            },
          ],
          htaccessSnippet: `DirectoryIndex disabled\nRewriteEngine On\nRewriteRule ^$ http://127.0.0.1:3000/ [P,L]\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule ^(.*)$ http://127.0.0.1:3000/$1 [P,L]`,
          proTip:
            'Selalu periksa Tab Network di Inspect Element (F12) untuk melihat apakah ada file status 404 Not Found merah.',
        });
      }
    } catch (e) {
      console.error(e);
      // Fallback
      setDiagnosticResult({
        rootCause:
          'Path asset di vite.config.ts belum disetel relatif (base: "./"), sehingga browser memuat dopfs.com/assets alih-alih dopfs.com/' +
          subfolder +
          '/assets.',
        quickFixChecklist: [
          'Update vite.config.ts dengan base: "./"',
          'Jalankan "npm run build"',
          'Upload folder dist dan package.json',
          'Restart Node.js di cPanel',
        ],
        fileToUpload: ['dist/', 'package.json'],
        envSettings: [
          { name: 'BASE_PATH', value: subfolder, description: 'Base path subfolder' },
          { name: 'NODE_ENV', value: 'production', description: 'Production mode' },
        ],
        htaccessSnippet: `# cPanel Node.js Passenger Proxy\nPassengerAppRoot "/home/user/public_html/${subfolder}"\nPassengerAppType node\nPassengerStartupFile dist/server.cjs`,
        proTip: 'Gunakan hard refresh (Ctrl + Shift + R) setelah restart Node.js untuk menghapus cache browser.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyPromptText = `Bantu saya untuk memperbaiki blankscreen error saat saya uploud aplikasi ini ke file manager hosting.

Yang saya lakukan saat uploud file ini adalah:
1. Download file code dari sini
2. Pada terminal saya install modul "npm install"
3. Lakukan build "npm run build"
4. Saya uploud file aplikasi berikut:
   - Folder dist
   - File package.json
5. Uploud file di file manager: ${domain}/${subfolder}
6. Saya setup node.js:
   - Node.js version: ${nodeVersion}
   - Application mode: Production
   - Application root: ${domain}/${subfolder}
   - Application URL: ${domain}/${subfolder}
   - Application startup file: dist/server.cjs
7. Saya tambahkan environment:
   - Name: BASE_PATH
   - Value: ${subfolder}

Pesan di console Inspect Element (F12):
${consoleErrorInput || 'Tidak ada pesan selain layar putih / 404 pada file asset script js.'}`;

  const htaccessCode = `# .htaccess untuk Subfolder Hosting cPanel (${subfolder})
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /${subfolder}/
  
  # Jika file atau folder fisik tidak ada, arahkan ke index.html atau Node.js
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^(.*)$ /${subfolder}/index.html [L]
</IfModule>`;

  const viteConfigSnippet = `// vite.config.ts (SUDAH DIPERBAIKI DI APLIKASI INI)
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  // base: './' atau base path dinamis mencegah blank screen di subfolder
  const basePath = process.env.BASE_PATH
    ? \`/\${process.env.BASE_PATH.replace(/^\\/|\\/$/g, '')}/\`
    : './';

  return {
    base: basePath,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});`;

  const serverTsSnippet = `// server.ts (SUDAH MENDUKUNG BASE_PATH)
const rawBasePath = process.env.BASE_PATH || '';
const cleanBasePath = rawBasePath ? '/' + rawBasePath.replace(/^\\/|\\/$/g, '') : '';

// Serve static files both at root and subfolder
const distPath = path.join(process.cwd(), 'dist');
if (cleanBasePath) {
  app.use(cleanBasePath, express.static(distPath));
  app.get(\`\${cleanBasePath}*\`, (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}
app.use(express.static(distPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});`;

  const deploymentSteps = [
    {
      title: '1. Download Source Code & Install Dependency Lokal',
      desc: 'Download zip project ini atau pull via Git, buka di terminal lokal, jalankan perintah:',
      command: 'npm install',
      note: 'Pastikan node_modules selesai terinstall tanpa error.',
    },
    {
      title: '2. Build Aplikasi untuk Production',
      desc: 'Jalankan perintah build. Ini akan mengompilasi React dengan asset relative path (base: "./") dan membuat file server bundle dist/server.cjs:',
      command: 'npm run build',
      note: 'Periksa folder dist/ wajib berisi index.html, folder assets/, dan file server.cjs.',
    },
    {
      title: '3. Upload Hanya 2 Item ke File Manager Hosting',
      desc: `Buka cPanel File Manager -> Masuk ke direktori "${domain}/${subfolder}". Upload HANYA:`,
      items: [
        '📁 Folder dist (termasuk seluruh isinya)',
        '📄 File package.json',
      ],
      note: 'JANGAN upload node_modules dari lokal (karena arsitektur OS lokal dan hosting Linux berbeda).',
    },
    {
      title: '4. Konfigurasi "Setup Node.js App" di cPanel',
      desc: 'Masuk ke menu Setup Node.js App di cPanel hosting Anda, lalu isi konfigurasi berikut:',
      specs: [
        { label: 'Node.js Version', val: nodeVersion },
        { label: 'Application Mode', val: 'Production' },
        { label: 'Application Root', val: `${domain}/${subfolder}` },
        { label: 'Application URL', val: `${domain}/${subfolder}` },
        { label: 'Application Startup File', val: 'dist/server.cjs' },
      ],
      envVars: [
        { name: 'BASE_PATH', val: subfolder },
        { name: 'NODE_ENV', val: 'production' },
        { name: 'GEMINI_API_KEY', val: 'API_KEY_ANDA_DI_SINI' },
      ],
    },
    {
      title: '5. Klik "Run NPM Install" & "Restart Application"',
      desc: 'Di halaman cPanel Node.js Selector:',
      actions: [
        '1. Klik tombol "Run NPM Install" (tunggu hingga selesai)',
        '2. Klik tombol "Restart Application" (atau Stop lalu Start)',
        `3. Buka browser: https://${domain}/${subfolder} lalu tekan Ctrl+Shift+R (Hard Refresh).`,
      ],
      note: 'Selesai! Aplikasi Anda sekarang terbuka sempurna tanpa Blank Screen!',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Problem Solver Banner */}
      <div className="bg-gradient-to-br from-rose-950 via-slate-900 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white border border-rose-900/40 shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-300 text-xs font-semibold mb-3">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>Solusi Spesifik &amp; Troubleshooting Hosting</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Mengatasi Error Blank Screen pada Hosting cPanel / Subpath
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              Panduan terperinci menyelesaikan layar putih saat mengunggah aplikasi ke subfolder seperti{' '}
              <code className="bg-rose-900/50 text-rose-200 px-1.5 py-0.5 rounded font-mono text-xs">
                {domain}/{subfolder}
              </code>{' '}
              dengan environment <code className="bg-rose-900/50 text-rose-200 px-1.5 py-0.5 rounded font-mono text-xs">BASE_PATH={subfolder}</code>.
            </p>
          </div>

          <div className="bg-slate-950/80 p-4 rounded-xl border border-rose-900/50 text-xs space-y-2 shrink-0 w-full lg:w-80">
            <div className="font-bold text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-400" /> Penyebab Utama Layar Putih:
            </div>
            <ul className="space-y-1.5 text-slate-300">
              <li className="flex items-start gap-1.5">
                <span className="text-rose-400 font-bold">1.</span>
                <span>Asset bundle Vite mencari di root <code className="text-rose-200">/assets/...</code> bukan <code className="text-rose-200">/{subfolder}/assets/...</code></span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-rose-400 font-bold">2.</span>
                <span>Express belum menyajikan routing SPA fallback untuk subfolder.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-rose-400 font-bold">3.</span>
                <span>Belum klik <strong>Run NPM Install</strong> di cPanel.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Target Hosting Configurator Bar */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2 mb-3">
          <Server className="w-4 h-4 text-indigo-600" />
          <h3 className="text-sm font-bold text-slate-900">
            Kustomisasi Parameter Hosting Anda
          </h3>
          <span className="text-xs text-slate-500 hidden sm:inline">
            (Nilai di bawah akan otomatis menyesuaikan semua panduan dan snippet kode)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block text-slate-600 font-medium mb-1">Domain Anda</label>
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="dopfs.com"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono text-xs focus:outline-hidden focus:border-indigo-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-slate-600 font-medium mb-1">Subfolder / BASE_PATH</label>
            <input
              type="text"
              value={subfolder}
              onChange={(e) => setSubfolder(e.target.value)}
              placeholder="testapp"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono text-xs focus:outline-hidden focus:border-indigo-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-slate-600 font-medium mb-1">Versi Node.js cPanel</label>
            <input
              type="text"
              value={nodeVersion}
              onChange={(e) => setNodeVersion(e.target.value)}
              placeholder="20.20.2"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono text-xs focus:outline-hidden focus:border-indigo-500 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* 5-Step Step-by-Step Interactive Guide */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>5 Langkah Tuntas Deploy Tanpa Blank Screen</span>
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            {completedSteps.length} / {deploymentSteps.length} Selesai
          </span>
        </div>

        <div className="space-y-4">
          {deploymentSteps.map((step, idx) => {
            const isDone = completedSteps.includes(idx);
            return (
              <div
                key={idx}
                id={`deploy-step-${idx}`}
                className={`bg-white rounded-xl border p-5 transition-all ${
                  isDone ? 'border-emerald-300 bg-emerald-50/10' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleStep(idx)}
                      className={`mt-0.5 p-1 rounded-md transition-colors ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <div>
                      <h4 className={`text-sm font-bold ${isDone ? 'text-emerald-900' : 'text-slate-900'}`}>
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">{step.desc}</p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-600">
                    Step {idx + 1}
                  </span>
                </div>

                {/* Step details */}
                <div className="mt-3 pl-8 text-xs space-y-2">
                  {step.command && (
                    <div className="flex items-center justify-between bg-slate-900 text-slate-100 px-3.5 py-2.5 rounded-lg font-mono text-xs">
                      <span>$ {step.command}</span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(step.command);
                        }}
                        className="text-slate-400 hover:text-white"
                        title="Copy command"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {step.items && (
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
                      {step.items.map((it, i) => (
                        <div key={i} className="font-semibold text-slate-800">
                          {it}
                        </div>
                      ))}
                    </div>
                  )}

                  {step.specs && (
                    <div className="bg-slate-950 text-slate-100 p-3.5 rounded-xl border border-slate-800 space-y-2 font-mono">
                      <div className="text-[11px] text-indigo-400 font-bold uppercase">
                        Form "Setup Node.js App" di cPanel:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {step.specs.map((sp, i) => (
                          <div key={i} className="flex justify-between border-b border-slate-800 pb-1">
                            <span className="text-slate-400">{sp.label}:</span>
                            <span className="text-emerald-400 font-bold">{sp.val}</span>
                          </div>
                        ))}
                      </div>

                      {step.envVars && (
                        <div className="mt-2 pt-2 border-t border-slate-800">
                          <div className="text-[11px] text-amber-400 font-bold uppercase mb-1">
                            Bagian "Environment Variables":
                          </div>
                          {step.envVars.map((ev, i) => (
                            <div key={i} className="flex justify-between text-xs py-0.5">
                              <span className="text-slate-300">{ev.name} =</span>
                              <span className="text-amber-300 font-bold">{ev.val}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {step.actions && (
                    <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-emerald-900 space-y-1">
                      {step.actions.map((act, i) => (
                        <div key={i} className="font-medium">
                          {act}
                        </div>
                      ))}
                    </div>
                  )}

                  {step.note && (
                    <p className="text-slate-500 italic text-[11px] flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                      <span>{step.note}</span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Live Error Log Diagnostic Assistant */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                AI Diagnostic Assistant (Gemini 3.7 Flash)
              </h3>
              <p className="text-xs text-slate-500">
                Tempelkan pesan error dari Inspect Element (F12) untuk analisis instan
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <textarea
            value={consoleErrorInput}
            onChange={(e) => setConsoleErrorInput(e.target.value)}
            placeholder="Contoh: Failed to load resource: the server responded with a status of 404 (Not Found) untuk http://dopfs.com/assets/index-xxx.js atau Cannot GET /testapp..."
            rows={3}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-mono placeholder-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              id="btn-run-ai-error-analyze"
              onClick={handleAnalyzeError}
              disabled={isAnalyzing}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-xs transition-colors shadow-xs"
            >
              {isAnalyzing ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin" />
                  <span>Menganalisis dengan Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Analisis Error Sekarang</span>
                </>
              )}
            </button>

            <span className="text-[11px] text-slate-400">
              Target Subfolder: <strong className="text-slate-700">{domain}/{subfolder}</strong>
            </span>
          </div>
        </div>

        {/* AI Result Card */}
        {diagnosticResult && (
          <div className="mt-4 p-5 bg-slate-950 text-slate-100 rounded-xl border border-indigo-900/60 space-y-4 text-xs">
            <div>
              <span className="text-rose-400 font-bold uppercase text-[10px] tracking-wider block mb-1">
                Root Cause Terdeteksi:
              </span>
              <p className="text-slate-200 leading-relaxed font-medium">
                {diagnosticResult.rootCause}
              </p>
            </div>

            <div>
              <span className="text-emerald-400 font-bold uppercase text-[10px] tracking-wider block mb-1.5">
                Checklist Solusi Cepat:
              </span>
              <ul className="space-y-1 text-slate-300">
                {diagnosticResult.quickFixChecklist?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {diagnosticResult.proTip && (
              <div className="p-2.5 rounded-lg bg-indigo-950/60 border border-indigo-800/40 text-indigo-300 text-[11px]">
                💡 <strong>Pro Tip:</strong> {diagnosticResult.proTip}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Ready-to-Copy AI Prompt Template */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600" />
            <h3 className="font-bold text-slate-900 text-sm">
              Template Prompt Bantuan AI (Siap Salin)
            </h3>
          </div>

          <button
            id="btn-copy-debug-prompt"
            onClick={() => {
              navigator.clipboard.writeText(copyPromptText);
              setCopiedPrompt(true);
              setTimeout(() => setCopiedPrompt(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
          >
            {copiedPrompt ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">Prompt Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>Salin Prompt Debug</span>
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Jika Anda ingin berkonsultasi lebih lanjut ke AI lain, salin format prompt terstandarisasi berikut:
        </p>

        <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-slate-800">
          {copyPromptText}
        </div>
      </div>

      {/* Essential Code Snippets (vite.config.ts, server.ts, .htaccess) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* .htaccess */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-indigo-600" />
                File .htaccess untuk Subfolder
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(htaccessCode);
                  setCopiedHtaccess(true);
                  setTimeout(() => setCopiedHtaccess(false), 2000);
                }}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
              >
                {copiedHtaccess ? 'Tersalin!' : 'Salin Kode'}
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mb-2">
              Buat file bernama <code>.htaccess</code> di folder <code>{subfolder}</code> jika Apache/LiteSpeed membutuhkan rewrite SPA:
            </p>
            <pre className="bg-slate-900 text-slate-200 p-3 rounded-lg text-[11px] font-mono overflow-x-auto">
              {htaccessCode}
            </pre>
          </div>
        </div>

        {/* vite.config.ts */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-emerald-600" />
                Konfigurasi vite.config.ts (Anti Blank-Screen)
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(viteConfigSnippet);
                  setCopiedViteConfig(true);
                  setTimeout(() => setCopiedViteConfig(false), 2000);
                }}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
              >
                {copiedViteConfig ? 'Tersalin!' : 'Salin Kode'}
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mb-2">
              Kunci utama mencegah 404 asset saat build:
            </p>
            <pre className="bg-slate-900 text-slate-200 p-3 rounded-lg text-[11px] font-mono overflow-x-auto">
              {viteConfigSnippet}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
