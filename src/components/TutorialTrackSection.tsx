import React, { useState } from 'react';
import { Play, CheckCircle2, Circle, Clock, Sparkles, Search, Layers } from 'lucide-react';
import { TutorialVideo } from '../types';

interface TutorialTrackSectionProps {
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  videos: TutorialVideo[];
  completedVideoIds: string[];
  onSelectVideo: (video: TutorialVideo) => void;
  onToggleComplete: (id: string) => void;
}

export const TutorialTrackSection: React.FC<TutorialTrackSectionProps> = ({
  title,
  subtitle,
  badge,
  badgeColor,
  videos,
  completedVideoIds,
  onSelectVideo,
  onToggleComplete,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = videos.filter(
    (v) =>
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.toolsUsed?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const completedCount = videos.filter((v) => completedVideoIds.includes(v.id)).length;
  const progressPercent = Math.round((completedCount / videos.length) * 100);

  return (
    <section className="space-y-6">
      {/* Track Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeColor}`}>
              {badge}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {videos.length} Modul Video
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {subtitle}
          </p>
        </div>

        {/* Progress Bar & Search */}
        <div className="w-full md:w-72 flex flex-col gap-3 shrink-0">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-slate-700">Progress Track</span>
              <span className="text-indigo-600 font-mono">
                {completedCount}/{videos.length} ({progressPercent}%)
              </span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari materi tutorial..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-indigo-500 focus:bg-white text-slate-800 placeholder-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredVideos.map((video) => {
          const isDone = completedVideoIds.includes(video.id);
          const thumbUrl = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;

          return (
            <div
              key={video.id}
              id={`card-video-${video.id}`}
              className={`bg-white rounded-xl border overflow-hidden transition-all duration-200 hover:shadow-md flex flex-col group ${
                isDone ? 'border-emerald-300 ring-1 ring-emerald-200' : 'border-slate-200'
              }`}
            >
              {/* Thumbnail Container */}
              <div
                onClick={() => onSelectVideo(video)}
                className="relative aspect-video w-full bg-slate-900 overflow-hidden cursor-pointer"
              >
                <img
                  src={thumbUrl}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />

                {/* Video number pill */}
                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-xs text-white text-[11px] font-bold border border-white/20">
                  Step {video.number}
                </div>

                {/* Duration badge */}
                {video.duration && (
                  <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-xs text-white text-[10px] font-mono">
                    <Clock className="w-3 h-3 text-indigo-400" />
                    <span>{video.duration}</span>
                  </div>
                )}

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-indigo-600 group-hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 ml-0.5 fill-white" />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3
                      onClick={() => onSelectVideo(video)}
                      className="font-bold text-sm text-slate-900 hover:text-indigo-600 transition-colors cursor-pointer line-clamp-2 leading-snug"
                    >
                      {video.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                    {video.description}
                  </p>
                </div>

                <div>
                  {/* Tool tags */}
                  {video.toolsUsed && video.toolsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {video.toolsUsed.slice(0, 2).map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                    <button
                      onClick={() => onToggleComplete(video.id)}
                      className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                        isDone
                          ? 'text-emerald-600 hover:text-emerald-700'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-100" />
                          <span className="font-semibold">Selesai</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-4 h-4 text-slate-400" />
                          <span>Tandai Selesai</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => onSelectVideo(video)}
                      className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      <span>Tonton Video</span>
                      <Play className="w-3 h-3 fill-indigo-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredVideos.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
          <p className="text-sm text-slate-500">Tidak ada tutorial yang cocok dengan pencarian Anda.</p>
        </div>
      )}
    </section>
  );
};
