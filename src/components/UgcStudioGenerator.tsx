import React, { useState } from 'react';
import { Sparkles, RotateCw, Copy, Check, Video, Clapperboard, Layers, MessageSquare, Flame } from 'lucide-react';
import { UGCGeneratedPlan } from '../types';

export const UgcStudioGenerator: React.FC = () => {
  const [productNiche, setProductNiche] = useState('Skincare Serum Mencerahkan Kulit');
  const [targetAudience, setTargetAudience] = useState('Wanita 18-35 tahun yang punya masalah kulit kusam & flek hitam');
  const [platform, setPlatform] = useState('TikTok & Instagram Reels');
  const [goal, setGoal] = useState('Viral Hook + Keranjang Kuning / Direct Checkout');
  const [tone, setTone] = useState('Otentik, energik, jujur (honest review), persuasif');

  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<UGCGeneratedPlan | null>(null);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const presets = [
    {
      name: '✨ Skincare & Glow',
      niche: 'Serum Retinol / Sunscreen Tone Up',
      audience: 'Wanita 18-32 thn, masalah breakout & kusam',
      goal: 'Viral hook & testimoni 7 hari pemakaian',
      tone: 'Honest review santai di kamar tidur',
    },
    {
      name: '📱 Gadget & Tech',
      niche: 'TWS Noise Cancelling / Powerbank Magsafe',
      audience: 'Mahasiswa & pekerja remote gen-z',
      goal: 'Problem solving saat kerja di cafe ramai',
      tone: 'Keren, to the point, visual audio cinematic',
    },
    {
      name: '👗 Fashion & OOTD',
      niche: 'Kemeja Linen Oversize / Celana Kulot Highwaist',
      audience: 'Remaja dan perempuan muda yang suka mix & match',
      goal: 'Inspirasi outfit ngampus/ngantor',
      tone: 'Trendy, aesthetic, dynamic beat music',
    },
    {
      name: '☕ F&B & Kuliner',
      niche: 'Kopi Susu Gula Aren Botolan / Keripik Pedas',
      audience: 'Pencinta cemilan & nongkrong',
      goal: 'Bikin ngiler (mukbang sound crunch)',
      tone: 'Asyik, heboh, sensory ASMR audio',
    },
  ];

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/generate-ugc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productNiche,
          targetAudience,
          platform,
          goal,
          tone,
        }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        setPlan(data.data);
      } else {
        // Fallback robust UGC plan
        setPlan({
          hooks: [
            'POV: Kamu nemuin produk ini sebelum sold out dan viral di mana-mana!',
            'Stop scroll kalau muka kamu masih sering kusam padahal udah coba semua skincare!',
            'Ternyata rahasia kulit glowing cuma modal 50 ribuan?! Ini buktinya.',
            'Jangan beli produk ini kalau kamu nggak mau ditanyain terus pake perawatan apa!',
            'Udah 7 hari aku cobain ini, dan hasilnya beneran di luar ekspektasi...',
          ],
          scenes: [
            {
              sceneNumber: 1,
              visualDescription: 'Kamera zoom in ekspresi terkejut memegang produk di depan cermin.',
              audioVoiceover: 'Sumpah ya, awalnya aku skeptis banget sama produk yang lagi rame ini...',
              onScreenText: 'INI BENERAN BAGUS?! 😱',
              aiPromptImageOrVideo: 'Young Asian female holding modern serum bottle in aesthetic bright bathroom, shocked happy expression, natural sunlight, 4k hyperrealistic photo',
            },
            {
              sceneNumber: 2,
              visualDescription: 'B-Roll close up tekstur tetesan serum menyerap cepat di kulit tangan.',
              audioVoiceover: 'Tapi pas pertama kali aplikasiin teksturnya, langsung nyerap dan nggak lengket sama sekali.',
              onScreenText: 'Tekstur ringan & langsung meresap ✨',
              aiPromptImageOrVideo: 'Macro close up of clear skincare serum droplet touching skin, soft glowing light, cinematic shallow depth of field',
            },
            {
              sceneNumber: 3,
              visualDescription: 'Split screen perbandingan Before (kusam) dan After (lembab glowing).',
              audioVoiceover: 'Lihat perbedaannya setelah pemakaian rutin, muka jadi jauh lebih kenyal dan cerah.',
              onScreenText: 'Day 1 vs Day 7 🌸',
              aiPromptImageOrVideo: 'Split comparison portrait of female face, left side tired natural, right side hydrated glowing healthy skin',
            },
            {
              sceneNumber: 4,
              visualDescription: 'Kreator tersenyum menunjuk ke arah pojok kiri bawah (keranjang kuning).',
              audioVoiceover: 'Mumpung lagi ada promo diskon bundling, langsung amankan sebelum kehabisan di keranjang kuning ya!',
              onScreenText: '👉 KLIK KERANJANG KUNING SEKARANG',
              aiPromptImageOrVideo: 'Friendly creator pointing down smiling excitedly, vibrant background, high conversion UGC style',
            },
          ],
          aiPrompts: {
            referenceBoardPrompt: 'UGC moodboard 4-grid: portrait of 24yo friendly Indonesian creator, modern minimalist apartment background, natural ring light, holding cosmetic bottle, hyperrealistic photography style, 9:16 aspect ratio',
            avatarPrompt: 'Realistic 23yo Southeast Asian woman smiling warmly, wearing casual cream sweater, clean skin makeup, speaking to smartphone front camera',
            videoMotionPrompt: 'Smooth handheld smartphone motion, female creator holding product, applying droplet gently, authentic TikTok vlog vibe',
            voiceoverTone: 'Ceria, natural, logat santai sehari-hari, tidak seperti membaca iklan formal.',
          },
          mechanics: 'Hook 3 detik (Pattern Interrupt) -> Agitate Problem (Kusam) -> Introduce Solution -> Visual Proof (Texture & Glow) -> Urgent Call-to-Action (Keranjang Kuning).',
          captionAndHashtags: 'Nyesel baru tau sekarang! 😭 Cobain sendiri dan buktiin hasilnya. Link order di bio/keranjang kuning ya! #RacunTikTok #SkincareViral #UGCReview #SpillProduk #KulitGlowing',
        });
      }
    } catch (e) {
      console.error('Error generating UGC:', e);
      // Fallback
      setPlan({
        hooks: [
          'Stop scroll! Ini dia produk viral yang wajib kamu punya minggu ini.',
          'Nyesel banget baru nemu sekarang...',
          'Buat kamu yang mager tapi pengen hasil maksimal, wajib tonton!',
        ],
        scenes: [
          {
            sceneNumber: 1,
            visualDescription: 'Close up produk dengan pencahayaan estetik',
            audioVoiceover: 'Kalian harus liat ini...',
            onScreenText: 'RACUN TIKTOK TERBARU 🔥',
            aiPromptImageOrVideo: 'High quality product shot with soft natural studio lighting',
          },
        ],
        aiPrompts: {
          referenceBoardPrompt: 'UGC creator portrait aesthetic lighting',
          avatarPrompt: 'Friendly female creator speaking to camera',
          videoMotionPrompt: 'Handheld camera movement authentic feel',
          voiceoverTone: 'Casual and energetic',
        },
        mechanics: 'Hook -> Demo -> CTA',
        captionAndHashtags: '#UGCViral #RacunProduk #ReviewJujur',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-violet-900 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-indigo-800/50">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>AI UGC Creative Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Generator Skrip &amp; Blueprint Video UGC Otomatis
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Hasilkan formula Hook 3 detik viral, breakdown storyboard scene-by-scene, prompt AI Reference Board (Midjourney / Flux / Veo), dan naskah voiceover konversi tinggi hanya dengan satu klik.
          </p>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Pilih Preset Niche Cepat:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setProductNiche(p.niche);
                setTargetAudience(p.audience);
                setGoal(p.goal);
                setTone(p.tone);
              }}
              className="p-3 bg-white hover:bg-indigo-50/50 border border-slate-200 hover:border-indigo-300 rounded-xl text-left transition-all text-xs group"
            >
              <div className="font-bold text-slate-900 group-hover:text-indigo-600">
                {p.name}
              </div>
              <div className="text-[11px] text-slate-500 truncate mt-0.5">
                {p.niche}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Input Parameters Form */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Layers className="w-4 h-4 text-indigo-600" />
          <span>Parameter Produk &amp; Target UGC</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-700 font-semibold mb-1">
              Produk / Niche / Keunggulan Utama
            </label>
            <input
              type="text"
              value={productNiche}
              onChange={(e) => setProductNiche(e.target.value)}
              placeholder="Contoh: Serum Retinol Anti Aging, TWS Bluetooth Bass..."
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-hidden focus:border-indigo-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">
              Target Audiens &amp; Pain Point
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="Contoh: Ibu muda 25-40 thn, sering lelah kulit kendur..."
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-hidden focus:border-indigo-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">
              Platform &amp; Format
            </label>
            <input
              type="text"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              placeholder="TikTok 9:16, Reels, Shopee Video, YouTube Shorts"
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-hidden focus:border-indigo-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">
              Gaya &amp; Persona Suara (Tone)
            </label>
            <input
              type="text"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              placeholder="Santai, jujur, excited, storytelling, edukatif"
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium focus:outline-hidden focus:border-indigo-500 focus:bg-white"
            />
          </div>
        </div>

        <button
          id="btn-generate-ugc-plan"
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs transition-colors shadow-md shadow-indigo-600/20"
        >
          {isLoading ? (
            <>
              <RotateCw className="w-4 h-4 animate-spin" />
              <span>Menyusun Blueprint Video UGC dengan Gemini AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Generate Blueprint UGC Lengkap</span>
            </>
          )}
        </button>
      </div>

      {/* Generated Result Output */}
      {plan && (
        <div className="space-y-6">
          {/* 5 Viral Hooks */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                <Flame className="w-4 h-4 text-rose-500" />
                <span>5 Ide Hook 3 Detik Pertama (Stop Scrolling)</span>
              </h3>
              <button
                onClick={() => copyToClipboard(plan.hooks?.join('\n') || '', 'hooks')}
                className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-medium"
              >
                {copiedSection === 'hooks' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSection === 'hooks' ? 'Tersalin!' : 'Salin Semua Hook'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {plan.hooks?.map((hook, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-start gap-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center shrink-0 text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="font-medium leading-relaxed">{hook}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scene Breakdown Storyboard */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                <Clapperboard className="w-4 h-4 text-indigo-600" />
                <span>Storyboard &amp; Scene Breakdown Video</span>
              </h3>
              <button
                onClick={() =>
                  copyToClipboard(
                    plan.scenes
                      ?.map(
                        (s) =>
                          `[Scene ${s.sceneNumber}]\nVisual: ${s.visualDescription}\nVoiceover: ${s.audioVoiceover}\nText: ${s.onScreenText}\nAI Prompt: ${s.aiPromptImageOrVideo}`
                      )
                      .join('\n\n') || '',
                    'scenes'
                  )
                }
                className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-medium"
              >
                {copiedSection === 'scenes' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSection === 'scenes' ? 'Tersalin!' : 'Salin Seluruh Scene'}</span>
              </button>
            </div>

            <div className="space-y-4">
              {plan.scenes?.map((scene, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white font-bold text-[11px]">
                      Scene {scene.sceneNumber || idx + 1}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                      Teks Layar: "{scene.onScreenText}"
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <div className="text-slate-500 text-[10px] font-bold uppercase mb-1">
                        🎬 Visual Action &amp; B-Roll:
                      </div>
                      <p className="text-slate-800">{scene.visualDescription}</p>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-slate-200">
                      <div className="text-indigo-600 text-[10px] font-bold uppercase mb-1">
                        🎙️ Voiceover Naskah Suara:
                      </div>
                      <p className="text-slate-900 font-medium">"{scene.audioVoiceover}"</p>
                    </div>
                  </div>

                  {scene.aiPromptImageOrVideo && (
                    <div className="bg-slate-900 text-slate-200 p-2.5 rounded-lg font-mono text-[11px] flex items-center justify-between gap-2">
                      <div className="truncate">
                        <span className="text-indigo-400 font-bold">Prompt AI:</span>{' '}
                        {scene.aiPromptImageOrVideo}
                      </div>
                      <button
                        onClick={() => copyToClipboard(scene.aiPromptImageOrVideo, `prompt_${idx}`)}
                        className="text-slate-400 hover:text-white shrink-0"
                        title="Salin Prompt"
                      >
                        {copiedSection === `prompt_${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* AI Reference & Avatar Prompts */}
          {plan.aiPrompts && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    Prompt Reference Board (Midjourney / Flux)
                  </span>
                  <button
                    onClick={() => copyToClipboard(plan.aiPrompts.referenceBoardPrompt, 'refPrompt')}
                    className="text-indigo-600 hover:text-indigo-700"
                  >
                    {copiedSection === 'refPrompt' ? 'Tersalin!' : 'Salin'}
                  </button>
                </div>
                <div className="bg-slate-900 text-slate-200 p-3 rounded-lg font-mono text-[11px] leading-relaxed">
                  {plan.aiPrompts.referenceBoardPrompt}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-violet-600" />
                    Prompt Motion &amp; Video (Kling / Veo / Runway)
                  </span>
                  <button
                    onClick={() => copyToClipboard(plan.aiPrompts.videoMotionPrompt, 'motionPrompt')}
                    className="text-indigo-600 hover:text-indigo-700"
                  >
                    {copiedSection === 'motionPrompt' ? 'Tersalin!' : 'Salin'}
                  </button>
                </div>
                <div className="bg-slate-900 text-slate-200 p-3 rounded-lg font-mono text-[11px] leading-relaxed">
                  {plan.aiPrompts.videoMotionPrompt}
                </div>
              </div>
            </div>
          )}

          {/* Caption and Hashtags */}
          {plan.captionAndHashtags && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  Caption &amp; Hashtag Siap Tayang
                </span>
                <button
                  onClick={() => copyToClipboard(plan.captionAndHashtags, 'caption')}
                  className="text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  {copiedSection === 'caption' ? 'Tersalin!' : 'Salin Caption'}
                </button>
              </div>
              <p className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-slate-800 leading-relaxed font-medium">
                {plan.captionAndHashtags}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
