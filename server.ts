import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI client server-side
  let ai: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!ai) {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return ai;
  }

  // Health and config API
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      uptime: process.uptime(),
      nodeVersion: process.version,
      basePath: process.env.BASE_PATH || '',
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  // UGC AI Generator Endpoint
  app.post('/api/generate-ugc', async (req, res) => {
    try {
      const { productNiche, targetAudience, platform, goal, tone } = req.body;

      const client = getGeminiClient();
      const prompt = `Anda adalah seorang Creative Director & AI UGC Specialist profesional tingkat dunia.
Tugas Anda adalah membuat Rencana Konten & Blueprint Video UGC Lengkap untuk:
- Kategori Produk/Niche: ${productNiche || 'Fashion / Tech / Lifestyle'}
- Target Audiens: ${targetAudience || 'Gen Z & Millenials'}
- Platform Utama: ${platform || 'TikTok & Instagram Reels'}
- Tujuan Konten: ${goal || 'Viral hook & konversi penjualan tinggi'}
- Nada Gaya (Tone): ${tone || 'Energik, otentik, relatable, persuasif'}

Berikan output terstruktur dalam format JSON dengan kunci:
1. "hooks": Array of 5 ide hook visual & audio 3 detik pertama yang sangat menghentak/stop scrolling.
2. "scenes": Array of 4-6 scene breakdown (setiap item ada: "sceneNumber", "visualDescription", "audioVoiceover", "onScreenText", "aiPromptImageOrVideo").
3. "aiPrompts": Object berisi rekomendasi prompt untuk ("referenceBoardPrompt", "avatarPrompt", "videoMotionPrompt", "voiceoverTone").
4. "mechanics": Penjelasan alur mekanikal UGC (hook -> problem -> solution -> demonstration -> call to action).
5. "captionAndHashtags": Caption siap pakai dengan hashtag viral.

Jawab HANYA dalam format JSON yang valid.`;

      const response = await client.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          systemInstruction: 'You are an elite UGC video strategist and AI prompt engineer. Always return clean valid JSON.',
        },
      });

      const text = response.text || '{}';
      try {
        const parsed = JSON.parse(text);
        return res.json({ success: true, data: parsed });
      } catch {
        return res.json({ success: true, raw: text });
      }
    } catch (error: any) {
      console.error('Error generating UGC plan:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Gagal memproses permintaan UGC dengan Gemini AI.',
      });
    }
  });

  // AI Error Diagnostic & Hosting Assistant Endpoint
  app.post('/api/analyze-error', async (req, res) => {
    try {
      const { errorLog, hostingType, nodeVersion, basePath, symptoms } = req.body;

      const client = getGeminiClient();
      const prompt = `Sebagai pakar DevOps, Hosting cPanel/Cloud Server, dan Frontend Architect (Node.js, Vite, React, Express), analisis masalah berikut dan berikan panduan perbaikan yang sangat akurat, langkah demi langkah:
- Gejala Error: ${symptoms || 'Blank screen / Layar putih saat dibuka di browser'}
- Detail Pesan Error / Log: ${errorLog || 'Tidak ada pesan error di browser selain layar putih, 404 pada file asset script, atau status 503 Service Unavailable.'}
- Platform Hosting: ${hostingType || 'cPanel Node.js Selector'}
- Versi Node.js: ${nodeVersion || '20.20.2'}
- Subfolder / BASE_PATH: ${basePath || 'testapp (dopfs.com/testapp)'}

Berikan panduan komprehensif dalam format JSON dengan struktur:
1. "rootCause": Penjelasan mengapa error tersebut terjadi (misalnya path asset absolut vs relatif, masalah dist/server.cjs vs index.html, Express routing, atau .htaccess).
2. "quickFixChecklist": Array of 5-7 checklist tindakan cepat untuk mengatasi blank screen.
3. "fileToUpload": Daftar file apa saja yang wajib diupload ke cPanel / File Manager dan lokasinya.
4. "envSettings": Rekomendasi nama variabel dan nilai environment di cPanel Setup Node.js.
5. "htaccessSnippet": Kode .htaccess yang tepat jika diperlukan reverse proxy atau rewrite.
6. "proTip": Tips penting pencegahan agar tidak terjadi lagi.

Jawab HANYA dalam format JSON yang valid.`;

      const response = await client.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          systemInstruction: 'You are an expert DevOps and Web Hosting troubleshooter. Always output valid JSON.',
        },
      });

      const text = response.text || '{}';
      try {
        const parsed = JSON.parse(text);
        return res.json({ success: true, data: parsed });
      } catch {
        return res.json({ success: true, raw: text });
      }
    } catch (error: any) {
      console.error('Error analyzing error:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Gagal menganalisis error.',
      });
    }
  });

  // Determine BASE_PATH
  const rawBasePath = process.env.BASE_PATH || '';
  const cleanBasePath = rawBasePath ? '/' + rawBasePath.replace(/^\/|\/$/g, '') : '';

  // In development, hook Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve dist folder
    const distPath = path.join(process.cwd(), 'dist');

    // Serve static files for both root and base path
    if (cleanBasePath) {
      app.use(cleanBasePath, express.static(distPath));
    }
    app.use(express.static(distPath));

    // Fallback to index.html for SPA routes
    if (cleanBasePath) {
      app.get(`${cleanBasePath}*`, (req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] UGC Studio running on http://0.0.0.0:${PORT} (Base: "${cleanBasePath || '/'}")`);
  });
}

startServer().catch((err) => {
  console.error('[Server] Failed to start server:', err);
  process.exit(1);
});
