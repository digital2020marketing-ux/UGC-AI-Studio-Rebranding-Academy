import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AppLauncherBanner } from './components/AppLauncherBanner';
import { TutorialTrackSection } from './components/TutorialTrackSection';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { BlankScreenResolver } from './components/BlankScreenResolver';
import { UgcStudioGenerator } from './components/UgcStudioGenerator';
import { ApiKeyHub } from './components/ApiKeyHub';
import { RebrandingPlayground } from './components/RebrandingPlayground';
import { USAGE_TUTORIALS, REBRANDING_TUTORIALS, APP_LINK } from './data/tutorials';
import { TutorialVideo } from './types';
import { Video, BookOpen, ShieldAlert, Sparkles, Cpu, Palette, ExternalLink, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('tutorials-usage');
  const [selectedVideo, setSelectedVideo] = useState<TutorialVideo | null>(null);
  const [completedVideoIds, setCompletedVideoIds] = useState<string[]>([]);

  const allVideos = [...USAGE_TUTORIALS, ...REBRANDING_TUTORIALS];

  // Load completed video status from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('completed_ugc_videos');
    if (saved) {
      try {
        setCompletedVideoIds(JSON.parse(saved));
      } catch {
        setCompletedVideoIds([]);
      }
    }
  }, []);

  const handleToggleComplete = (id: string) => {
    let updated: string[];
    if (completedVideoIds.includes(id)) {
      updated = completedVideoIds.filter((v) => v !== id);
    } else {
      updated = [...completedVideoIds, id];
    }
    setCompletedVideoIds(updated);
    localStorage.setItem('completed_ugc_videos', JSON.stringify(updated));
  };

  const totalVideos = allVideos.length;
  const totalCompleted = completedVideoIds.length;
  const progressPercent = Math.round((totalCompleted / totalVideos) * 100);

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        progressPercent={progressPercent}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Top App Launcher Hero */}
        <AppLauncherBanner />

        {/* Dynamic View Sections */}
        {activeTab === 'tutorials-usage' && (
          <TutorialTrackSection
            title="Track 1: Panduan Lengkap Menggunakan Aplikasi AI UGC"
            subtitle="Pelajari 9 modul video terstruktur mulai dari pemahaman otak AI, cara klaim API Key, riset awal UGC, pembuatan reference board, generate video AI, hingga perakitan video viral."
            badge="Tutorial Penggunaan (9 Video)"
            badgeColor="bg-indigo-100 text-indigo-800 border border-indigo-200"
            videos={USAGE_TUTORIALS}
            completedVideoIds={completedVideoIds}
            onSelectVideo={(v) => setSelectedVideo(v)}
            onToggleComplete={handleToggleComplete}
          />
        )}

        {activeTab === 'tutorials-rebrand' && (
          <TutorialTrackSection
            title="Track 2: Panduan Rebranding, Build &amp; Hosting cPanel"
            subtitle="Pelajari 6 modul step-by-step untuk memodifikasi identitas aplikasi, mengganti nama & logo, proses kompilasi build, upload file manager hosting, setup backend Node.js, dan perbaikan error."
            badge="Tutorial Rebranding & Hosting (6 Video)"
            badgeColor="bg-violet-100 text-violet-800 border border-violet-200"
            videos={REBRANDING_TUTORIALS}
            completedVideoIds={completedVideoIds}
            onSelectVideo={(v) => setSelectedVideo(v)}
            onToggleComplete={handleToggleComplete}
          />
        )}

        {activeTab === 'blank-screen-fix' && <BlankScreenResolver />}

        {activeTab === 'ugc-ai-studio' && <UgcStudioGenerator />}

        {activeTab === 'api-key-hub' && (
          <ApiKeyHub onSelectVideo={(v) => setSelectedVideo(v)} />
        )}

        {activeTab === 'rebrand-tool' && (
          <RebrandingPlayground onSelectVideo={(v) => setSelectedVideo(v)} />
        )}
      </main>

      {/* Video Modal Player */}
      <VideoPlayerModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
        onSelectVideo={(v) => setSelectedVideo(v)}
        allVideos={allVideos}
        completedVideoIds={completedVideoIds}
        onToggleComplete={handleToggleComplete}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">UGC AI Studio &amp; Rebranding Academy</span>
            <span>•</span>
            <span>Didukung oleh Gemini 3.7 Flash &amp; Vite Node.js</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={APP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-1"
            >
              <span>Aplikasi AI Studio</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <button
              onClick={() => setActiveTab('blank-screen-fix')}
              className="text-rose-600 hover:text-rose-700 font-medium"
            >
              Panduan Fix Blank Screen
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
