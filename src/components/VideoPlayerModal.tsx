import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Circle, ExternalLink, ChevronLeft, ChevronRight, Bookmark, Sparkles, Clock, Layers } from 'lucide-react';
import { TutorialVideo } from '../types';

interface VideoPlayerModalProps {
  video: TutorialVideo | null;
  onClose: () => void;
  onSelectVideo: (video: TutorialVideo) => void;
  allVideos: TutorialVideo[];
  completedVideoIds: string[];
  onToggleComplete: (id: string) => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  onClose,
  onSelectVideo,
  allVideos,
  completedVideoIds,
  onToggleComplete,
}) => {
  const [personalNotes, setPersonalNotes] = useState('');
  const [checkedChecklist, setCheckedChecklist] = useState<number[]>([]);

  useEffect(() => {
    if (video) {
      const savedNote = localStorage.getItem(`note_${video.id}`) || '';
      setPersonalNotes(savedNote);

      const savedChecks = localStorage.getItem(`checklist_${video.id}`);
      if (savedChecks) {
        try {
          setCheckedChecklist(JSON.parse(savedChecks));
        } catch {
          setCheckedChecklist([]);
        }
      } else {
        setCheckedChecklist([]);
      }
    }
  }, [video]);

  if (!video) return null;

  const isCompleted = completedVideoIds.includes(video.id);
  const currentIndex = allVideos.findIndex((v) => v.id === video.id);
  const prevVideo = currentIndex > 0 ? allVideos[currentIndex - 1] : null;
  const nextVideo = currentIndex < allVideos.length - 1 ? allVideos[currentIndex + 1] : null;

  const handleNoteChange = (text: string) => {
    setPersonalNotes(text);
    localStorage.setItem(`note_${video.id}`, text);
  };

  const handleChecklistToggle = (index: number) => {
    const updated = checkedChecklist.includes(index)
      ? checkedChecklist.filter((i) => i !== index)
      : [...checkedChecklist, index];
    setCheckedChecklist(updated);
    localStorage.setItem(`checklist_${video.id}`, JSON.stringify(updated));
  };

  const embedUrl = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1${
    video.timestamp ? `&start=${video.timestamp}` : ''
  }&rel=0`;

  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}${
    video.timestamp ? `&t=${video.timestamp}s` : ''
  }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden text-white my-auto flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-indigo-600 text-white shrink-0">
              #{video.number}
            </span>
            <h3 className="font-bold text-sm sm:text-base text-slate-100 truncate">
              {video.title}
            </h3>
            <span className="text-xs text-slate-400 hidden sm:inline">
              ({video.category === 'usage' ? 'Cara Pakai' : 'Rebranding & Hosting'})
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              id="btn-modal-complete-toggle"
              onClick={() => onToggleComplete(video.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                isCompleted
                  ? 'bg-emerald-600/90 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              <span>{isCompleted ? 'Selesai Dipelajari' : 'Tandai Selesai'}</span>
            </button>

            <button
              id="btn-modal-close"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Video Player */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black shadow-lg border border-slate-800">
              <iframe
                src={embedUrl}
                title={video.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Video Meta & Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                {video.duration && (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Durasi: {video.duration}</span>
                  </span>
                )}
                {video.timestamp && (
                  <span className="px-2.5 py-1 rounded-md bg-amber-950/80 border border-amber-800/40 text-amber-300">
                    Mulai di menit 00:{video.timestamp}s
                  </span>
                )}
              </div>

              <a
                href={youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 underline"
              >
                <span>Tonton di YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Description */}
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Ringkasan Materi Video
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                {video.description}
              </p>

              {/* Tools list */}
              {video.toolsUsed && video.toolsUsed.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/60">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Layers className="w-3 h-3" /> Tools/Modul:
                  </span>
                  {video.toolsUsed.map((tool, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-950/70 border border-indigo-800/40 text-indigo-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Interactive Checklist & Notes */}
          <div className="flex flex-col gap-4">
            {/* Key Learning Points */}
            <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Poin Kunci Pembelajaran
              </h4>
              <ul className="space-y-2 text-xs text-slate-200">
                {video.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Checklist */}
            <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 flex-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Checklist Praktik
              </h4>
              <div className="space-y-2">
                {video.checklist.map((item, idx) => {
                  const isChecked = checkedChecklist.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => handleChecklistToggle(idx)}
                      className={`w-full text-left flex items-start gap-2.5 p-2 rounded-lg text-xs transition-colors ${
                        isChecked
                          ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-800/30'
                          : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 border border-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-emerald-600 focus:ring-0"
                      />
                      <span className={isChecked ? 'line-through opacity-80' : ''}>
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personal Notes */}
            <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5" /> Catatan Pribadi (Tersimpan)
                </h4>
              </div>
              <textarea
                value={personalNotes}
                onChange={(e) => handleNoteChange(e.target.value)}
                placeholder="Tuliskan catatan penting, prompt favorit, atau catatan hosting Anda di sini..."
                rows={3}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-hidden focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Modal Footer: Next / Prev Navigation */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs">
          <div>
            {prevVideo ? (
              <button
                id="btn-modal-prev-video"
                onClick={() => onSelectVideo(prevVideo)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Sebelumnya: #{prevVideo.number} {prevVideo.title.slice(0, 20)}...</span>
                <span className="sm:hidden">Sebelumnya</span>
              </button>
            ) : (
              <div />
            )}
          </div>

          <div className="text-slate-400 font-mono text-[11px]">
            Video {currentIndex + 1} dari {allVideos.length}
          </div>

          <div>
            {nextVideo ? (
              <button
                id="btn-modal-next-video"
                onClick={() => onSelectVideo(nextVideo)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
              >
                <span className="hidden sm:inline">Berikutnya: #{nextVideo.number} {nextVideo.title.slice(0, 20)}...</span>
                <span className="sm:hidden">Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
              >
                Tutup Selesai
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
