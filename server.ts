import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  GoogleGenAI,
  Modality,
  ThinkingLevel,
  Type,
  type LiveServerMessage,
} from '@google/genai';
import { WebSocketServer, type WebSocket } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

function createGeminiClient(apiVersion?: string): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const MENTOR_SYSTEM_PROMPTS: Record<string, { name: string; voice: string; role: string }> = {
  software: {
    name: 'Aarav',
    voice: 'Fenrir',
    role: 'Staff Software Engineer at CloudForge Labs',
  },
  datascience: {
    name: 'Riya',
    voice: 'Kore',
    role: 'Principal Data Scientist at NexusMind Analytics',
  },
  doctor: {
    name: 'Dr. Meera',
    voice: 'Zephyr',
    role: 'Senior Emergency & Surgical Attending at Aegis Medical Center',
  },
  civil: {
    name: 'Arjun',
    voice: 'Charon',
    role: 'Lead Structural & Site Engineer at Structura Civil Corp',
  },
  mechanical: {
    name: 'Ananya',
    voice: 'Kore',
    role: 'Principal Robotics & CAD Engineer at Kinetix Robotics',
  },
  cybersecurity: {
    name: 'Kabir',
    voice: 'Puck',
    role: 'SOC Lead & Incident Commander at Sentinel Cyber Defense',
  },
  teacher: {
    name: 'Priya',
    voice: 'Zephyr',
    role: 'Master Classroom Educator at Horizon Academy',
  },
  architect: {
    name: 'Neha',
    voice: 'Kore',
    role: 'Principal Architect at Atelier Spatial Studio',
  },
  entrepreneur: {
    name: 'Vikram',
    voice: 'Puck',
    role: 'Founder & Seed Operator at LaunchPad Ventures',
  },
  lawyer: {
    name: 'Adv. Dev',
    voice: 'Charon',
    role: 'Senior Litigation & Corporate Counsel at Veritas Law Chambers',
  },
  ai_engineer: {
    name: 'Kavya',
    voice: 'Kore',
    role: 'Lead AI & LLM Systems Architect at SynapseAI Labs',
  },
  uiux: {
    name: 'Zoya',
    voice: 'Zephyr',
    role: 'Principal Product & UX Designer at PixelCraft Atelier',
  },
  finance: {
    name: 'Siddharth',
    voice: 'Charon',
    role: 'Chartered Accountant & FinTech Risk VP at Meridian Capital',
  },
  marketing: {
    name: 'Tara',
    voice: 'Kore',
    role: 'Head of Digital Growth & Brand Strategy at PulseWave Media',
  },
};

function formatApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  if (lower.includes('api_key') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message: 'API key missing or unauthorized. Please select a valid GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message: 'Image/AI quota reached on this API key. Attach a billing-enabled GEMINI_API_KEY in Settings > Secrets for unlimited AI scenes.',
    };
  }
  if (lower.includes('unavailable') || lower.includes('503') || lower.includes('high demand')) {
    return {
      status: 503,
      message: 'The AI model is briefly busy right now—please try again in a moment.',
    };
  }
  if (lower.includes('not_found') || lower.includes('404')) {
    return { status: 404, message: raw };
  }
  return { status: 500, message: raw };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'FutureMe' });
  });

  app.post('/api/tts', async (req, res) => {
    try {
      const body = req.body as {
        text?: unknown;
        language?: unknown;
        careerId?: unknown;
      };
      const rawText = typeof body.text === 'string' ? body.text.trim() : '';
      if (!rawText) {
        res.status(400).json({ error: 'Text is required for speech synthesis.' });
        return;
      }

      const language = body.language === 'te' ? 'te' : 'en';
      const careerId = typeof body.careerId === 'string' ? body.careerId : 'software';
      const mentor = MENTOR_SYSTEM_PROMPTS[careerId] || MENTOR_SYSTEM_PROMPTS.software;
      const clippedText = rawText.slice(0, 900);

      const ai = createGeminiClient('v1beta');
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: clippedText,
                speechMetadata: {
                  style:
                    language === 'te'
                      ? 'Warm, crystal-clear native Telugu speaker using natural conversational Andhra/Telangana pacing and accurate pronunciation of English career terms'
                      : 'Warm, confident, conversational career mentor',
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: mentor.voice },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({ error: 'No audio returned from TTS model.' });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
      });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Real-time story-style conversational AI for Main Guides & Room Colleagues (gemini-4-hydrogen)
  app.post('/api/dialogue-chat', async (req, res) => {
    try {
      const body = req.body as {
        speakerName?: unknown;
        speakerRole?: unknown;
        careerId?: unknown;
        districtName?: unknown;
        isColleague?: unknown;
        language?: unknown;
        taskSummary?: unknown;
        taskClue?: unknown;
        history?: unknown;
        userMessage?: unknown;
      };

      const userMessage = typeof body.userMessage === 'string' ? body.userMessage.trim() : '';
      if (!userMessage) {
        res.status(400).json({ error: 'Message text is required.' });
        return;
      }

      const speakerName = typeof body.speakerName === 'string' ? body.speakerName : 'Aarav';
      const speakerRole = typeof body.speakerRole === 'string' ? body.speakerRole : 'Senior Career Guide';
      const districtName = typeof body.districtName === 'string' ? body.districtName : 'Career Studio';
      const isColleague = Boolean(body.isColleague);
      const language = body.language === 'te' ? 'te' : 'en';
      const taskSummary = typeof body.taskSummary === 'string' ? body.taskSummary.slice(0, 350) : '';
      const taskClue = typeof body.taskClue === 'string' ? body.taskClue.slice(0, 350) : '';

      const historyArr = Array.isArray(body.history)
        ? body.history
            .slice(-6)
            .map((h) => {
              const item = h as { sender?: unknown; text?: unknown };
              const sender = item.sender === 'user' ? 'User' : speakerName;
              const txt = typeof item.text === 'string' ? item.text.slice(0, 300) : '';
              return txt ? `${sender}: ${txt}` : '';
            })
            .filter(Boolean)
            .join('\n')
        : '';

      const langInstruction =
        language === 'te'
          ? 'Speak naturally in warm, conversational Telugu (తెలుగు లిపి) like characters talking in an engaging story, keeping common technical terms simple and natural.'
          : 'Speak naturally in warm, vivid, conversational English like characters talking face-to-face in an interactive story.';

      const systemInstruction = `You are ${speakerName}, ${speakerRole} working inside ${districtName}. ${
        isColleague
          ? 'You are a friendly teammate working right alongside the user in this room, helping them understand the job and solve the assigned room task.'
          : 'You are the Main Guide welcoming the user into this career room, briefly sharing realistic day-to-day truths about the role, and guiding them through the room task.'
      }
${langInstruction}
Keep the spoken reply crisp and engaging (2 to 3 natural sentences, max 55 words) so it flows like real-time story dialogue.
${taskSummary ? `Current Room Task context: ${taskSummary}` : ''}
${taskClue ? `Your helpful domain insight/clue: ${taskClue}` : ''}`;

      const ai = createGeminiClient();
      const promptContents = `${historyArr ? `Recent conversation:\n${historyArr}\n\n` : ''}User says: ${userMessage.slice(0, 500)}`;
      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          reply: {
            type: Type.STRING,
            description: 'Warm, natural story-style spoken reply in the requested language.',
          },
          expression: {
            type: Type.STRING,
            description: 'One of encouraging, thoughtful, serious.',
          },
        },
      };

      const attempts: Array<{ model: string; useThinking: boolean; delayMs: number }> = [
        { model: 'gemini-4-hydrogen', useThinking: true, delayMs: 0 },
        { model: 'gemini-4-hydrogen', useThinking: true, delayMs: 550 },
        { model: 'gemini-3.1-flash-lite', useThinking: false, delayMs: 700 },
      ];

      let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
      let lastErr: unknown = null;

      for (const attempt of attempts) {
        if (attempt.delayMs > 0) {
          await new Promise((resolve) => setTimeout(resolve, attempt.delayMs));
        }
        try {
          response = await ai.models.generateContent({
            model: attempt.model,
            contents: promptContents,
            config: {
              systemInstruction,
              ...(attempt.useThinking ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
              responseMimeType: 'application/json',
              responseSchema,
            },
          });
          break;
        } catch (err) {
          lastErr = err;
          const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
          const isTransient =
            msg.includes('503') ||
            msg.includes('unavailable') ||
            msg.includes('high demand') ||
            msg.includes('overloaded');
          if (!isTransient) {
            throw err;
          }
        }
      }

      if (!response) {
        throw lastErr ?? new Error('AI dialogue service temporarily unavailable.');
      }

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        reply?: string;
        expression?: string;
      };

      const expression =
        parsed.expression === 'thoughtful' || parsed.expression === 'serious'
          ? parsed.expression
          : 'encouraging';

      res.json({
        reply: parsed.reply?.trim() || '',
        expression,
      });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // AI Career Survival & Capability Evaluation after room mission / 60s shift play
  app.post('/api/survival-assessment', async (req, res) => {
    try {
      const body = req.body as {
        careerId?: unknown;
        careerName?: unknown;
        companyName?: unknown;
        language?: unknown;
        playerName?: unknown;
        roomTasksCompleted?: unknown;
        shiftScore?: unknown;
        shiftAccuracy?: unknown;
        shiftComposure?: unknown;
        shiftSummary?: unknown;
        engagement?: unknown;
        naturalFlow?: unknown;
        longTermFit?: unknown;
        coursesTestedCount?: unknown;
      };

      const careerId = typeof body.careerId === 'string' ? body.careerId : 'software';
      const careerName = typeof body.careerName === 'string' ? body.careerName : careerId;
      const companyName = typeof body.companyName === 'string' ? body.companyName : 'Career Studio';
      const language = body.language === 'te' ? 'te' : 'en';
      const playerName = typeof body.playerName === 'string' && body.playerName.trim() ? body.playerName.trim() : 'Explorer';
      const roomTasksCompleted = Array.isArray(body.roomTasksCompleted)
        ? body.roomTasksCompleted.map(String)
        : [];
      const shiftScore = typeof body.shiftScore === 'number' ? body.shiftScore : null;
      const shiftAccuracy = typeof body.shiftAccuracy === 'number' ? body.shiftAccuracy : null;
      const shiftComposure = typeof body.shiftComposure === 'number' ? body.shiftComposure : null;
      const shiftSummary = typeof body.shiftSummary === 'string' ? body.shiftSummary.slice(0, 300) : '';
      const engagement = typeof body.engagement === 'number' ? body.engagement : null;
      const naturalFlow = typeof body.naturalFlow === 'number' ? body.naturalFlow : null;
      const longTermFit = typeof body.longTermFit === 'string' ? body.longTermFit : null;
      const coursesTestedCount = typeof body.coursesTestedCount === 'number' ? body.coursesTestedCount : 1;

      const ai = createGeminiClient();
      const langPrompt =
        language === 'te'
          ? 'Write all text fields (headline, whyVerdict, strengths, risksToWatch, nextActions) in natural conversational Telugu (తెలుగు లిపి) with clear career terms.'
          : 'Write all text fields in crisp, honest, motivating plain English.';

      const systemInstruction = `You are a candid AI Career Survival & Capability Evaluator on FutureMe.
Your job is to tell ${playerName} honestly whether they can SURVIVE and thrive in "${careerName}" (${companyName}) based on how they just played the 3D room missions, 60-second pressure shift, and post-shift gut check.
${langPrompt}
Rules:
- Be genuinely analytical and honest: if shiftScore < 55 or longTermFit == 'no' or engagement <= 2, set verdictTier to 'HIGH_BURNOUT_RISK' and canSurvive to false (explaining kindly what needs training or whether another course fits better).
- If shiftScore >= 70 AND (engagement >= 4 OR longTermFit == 'yes'), set verdictTier to 'SURVIVE_AND_THRIVE' and canSurvive to true.
- Otherwise set verdictTier to 'TRAINABLE_FIT' and canSurvive to true (meaning they can survive if they fix specific skill/pressure gaps).
- Keep whyVerdict to 2-3 clear sentences directly citing their played metrics.
- Provide 2 strengths, 2 concrete risksToWatch, and 3 actionable nextActions.`;

      const evidenceSummary = JSON.stringify({
        playerName,
        careerId,
        careerName,
        roomTasksCompleted,
        shiftScore,
        shiftAccuracy,
        shiftComposure,
        shiftSummary,
        engagementOutOf5: engagement,
        naturalFlowOutOf5: naturalFlow,
        longTermStaminaFit: longTermFit,
        totalCoursesTestedSoFar: coursesTestedCount,
      });

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          canSurvive: { type: Type.BOOLEAN },
          verdictTier: {
            type: Type.STRING,
            description: 'SURVIVE_AND_THRIVE, TRAINABLE_FIT, or HIGH_BURNOUT_RISK',
          },
          survivalPercent: { type: Type.INTEGER },
          capabilityScore: { type: Type.INTEGER },
          stressHandlingScore: { type: Type.INTEGER },
          headline: { type: Type.STRING },
          whyVerdict: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          risksToWatch: { type: Type.ARRAY, items: { type: Type.STRING } },
          nextActions: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
      };

      const attempts: Array<{ model: string; useThinking: boolean; delayMs: number }> = [
        { model: 'gemini-4-hydrogen', useThinking: true, delayMs: 0 },
        { model: 'gemini-4-hydrogen', useThinking: true, delayMs: 500 },
        { model: 'gemini-3.1-flash-lite', useThinking: false, delayMs: 650 },
      ];

      let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
      let lastErr: unknown = null;
      for (const attempt of attempts) {
        if (attempt.delayMs > 0) {
          await new Promise((r) => setTimeout(r, attempt.delayMs));
        }
        try {
          response = await ai.models.generateContent({
            model: attempt.model,
            contents: `Evaluate career survival capability from this gameplay evidence:\n${evidenceSummary}`,
            config: {
              systemInstruction,
              ...(attempt.useThinking ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
              responseMimeType: 'application/json',
              responseSchema,
            },
          });
          break;
        } catch (err) {
          lastErr = err;
          const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
          const isTransient =
            msg.includes('503') ||
            msg.includes('unavailable') ||
            msg.includes('high demand') ||
            msg.includes('overloaded');
          if (!isTransient) throw err;
        }
      }

      if (!response) {
        throw lastErr ?? new Error('Survival assessment model unavailable.');
      }

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        canSurvive?: boolean;
        verdictTier?: string;
        survivalPercent?: number;
        capabilityScore?: number;
        stressHandlingScore?: number;
        headline?: string;
        whyVerdict?: string;
        strengths?: string[];
        risksToWatch?: string[];
        nextActions?: string[];
      };

      const tier =
        parsed.verdictTier === 'SURVIVE_AND_THRIVE' ||
        parsed.verdictTier === 'HIGH_BURNOUT_RISK'
          ? parsed.verdictTier
          : 'TRAINABLE_FIT';

      const clamp = (n: unknown, fallback: number) =>
        typeof n === 'number' && Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : fallback;

      res.json({
        careerId,
        canSurvive: typeof parsed.canSurvive === 'boolean' ? parsed.canSurvive : tier !== 'HIGH_BURNOUT_RISK',
        verdictTier: tier,
        survivalPercent: clamp(parsed.survivalPercent, shiftScore ?? 64),
        capabilityScore: clamp(parsed.capabilityScore, shiftAccuracy ?? 65),
        stressHandlingScore: clamp(parsed.stressHandlingScore, shiftComposure ?? 62),
        headline: parsed.headline?.trim() || `${careerName} Capability Verdict`,
        whyVerdict: parsed.whyVerdict?.trim() || '',
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths.slice(0, 3) : [],
        risksToWatch: Array.isArray(parsed.risksToWatch) ? parsed.risksToWatch.slice(0, 3) : [],
        nextActions: Array.isArray(parsed.nextActions) ? parsed.nextActions.slice(0, 4) : [],
      });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Live AI-generated & edited story illustrations (gemini-nano-banana-2.1)
  app.post('/api/dialogue-image', async (req, res) => {
    try {
      const body = req.body as {
        prompt?: unknown;
        districtName?: unknown;
        speakerName?: unknown;
        editImageDataUrl?: unknown;
        aspectRatio?: unknown;
        imageSize?: unknown;
      };
      const rawPrompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
      if (!rawPrompt) {
        res.status(400).json({ error: 'Image prompt is required.' });
        return;
      }

      const districtName = typeof body.districtName === 'string' ? body.districtName : 'modern workplace';
      const allowedRatios = new Set(['1:1', '3:4', '4:3', '9:16', '16:9']);
      const aspectRatio =
        typeof body.aspectRatio === 'string' && allowedRatios.has(body.aspectRatio)
          ? body.aspectRatio
          : '16:9';
      const allowedSizes = new Set(['1K', '2K', '4K']);
      const imageSize =
        typeof body.imageSize === 'string' && allowedSizes.has(body.imageSize)
          ? body.imageSize
          : '1K';

      const parts: Array<{ text: string } | { inlineData: { data: string; mimeType: string } }> = [];

      if (typeof body.editImageDataUrl === 'string' && body.editImageDataUrl.startsWith('data:image/')) {
        const match = body.editImageDataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
        if (match) {
          parts.push({
            inlineData: {
              mimeType: match[1],
              data: match[2],
            },
          });
          parts.push({
            text: `Edit this career studio illustration while keeping its warm cozy sunlit 3D diorama style clean with no text overlays: ${rawPrompt.slice(0, 420)}`,
          });
        }
      }

      if (parts.length === 0) {
        parts.push({
          text: `Warm vibrant stylized 3D diorama storybook illustration, cozy sunlit daylight studio aesthetic, clean composition, no text or labels: ${rawPrompt.slice(0, 420)}. Setting: ${districtName}.`,
        });
      }

      const ai = createGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-nano-banana-2.1',
        contents: {
          parts,
        },
        config: {
          imageConfig: {
            aspectRatio,
            imageSize,
          },
        },
      });

      let imageDataUrl: string | null = null;
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? 'image/png';
          imageDataUrl = `data:${mime};base64,${part.inlineData.data}`;
          break;
        }
      }

      if (!imageDataUrl) {
        res.status(502).json({ error: 'No image returned from image generation model.' });
        return;
      }

      res.json({ imageDataUrl });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/animate-video', async (req, res) => {
    try {
      const body = req.body as {
        imageBase64?: unknown;
        mimeType?: unknown;
        prompt?: unknown;
        aspectRatio?: unknown;
      };

      if (typeof body.imageBase64 !== 'string' || body.imageBase64.length < 16) {
        res.status(400).json({ error: 'Please upload a valid image file.' });
        return;
      }

      const allowedMimes = ['image/png', 'image/jpeg', 'image/webp'];
      const mimeType =
        typeof body.mimeType === 'string' && allowedMimes.includes(body.mimeType)
          ? body.mimeType
          : 'image/png';

      const aspectRatio = body.aspectRatio === '9:16' ? '9:16' : '16:9';
      const prompt =
        typeof body.prompt === 'string' && body.prompt.trim().length > 0
          ? body.prompt.trim().slice(0, 600)
          : 'Cinematic smooth camera push-in bringing this career scene to life with subtle natural motion and studio lighting.';

      const cleanBase64 = body.imageBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
      const ai = createGeminiClient();

      const interaction = await ai.interactions.create(
        {
          model: 'gemini-omni-1.2-flash',
          input: [
            {
              type: 'image',
              mime_type: mimeType,
              data: cleanBase64,
            },
            {
              type: 'text',
              text: prompt,
            },
          ],
          background: false,
          store: false,
          stream: false,
          response_format: {
            type: 'video',
            aspect_ratio: aspectRatio,
            duration: '5s',
          },
        },
        { timeout: 300000 }
      );

      const videoPart = interaction.output_video;
      if (!videoPart || (!videoPart.data && !videoPart.uri)) {
        res.status(502).json({
          error: 'Video generation completed without a video payload. Please try again.',
        });
        return;
      }

      res.json({
        videoBase64: videoPart.data ?? null,
        videoUri: videoPart.uri ?? null,
        mimeType: videoPart.mime_type || 'video/mp4',
        aspectRatio,
        interactionId: interaction.id,
      });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = http.createServer(app);

  // Real-time bidirectional Live API voice WebSocket bridge (gemini-3.8-live)
  const wss = new WebSocketServer({ server, path: '/api/live-voice' });

  wss.on('connection', async (clientWs: WebSocket, req) => {
    let liveSession: {
      sendRealtimeInput: (params: { audio?: { data: string; mimeType: string }; text?: string }) => void;
      close: () => void;
    } | null = null;
    let closed = false;

    const safeSend = (payload: Record<string, unknown>) => {
      if (!closed && clientWs.readyState === 1) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    try {
      const url = new URL(req.url || '/api/live-voice', 'http://localhost');
      const careerId = url.searchParams.get('careerId') || 'software';
      const language = url.searchParams.get('language') === 'te' ? 'te' : 'en';
      const mentor = MENTOR_SYSTEM_PROMPTS[careerId] || MENTOR_SYSTEM_PROMPTS.software;

      const languageRule =
        language === 'te'
          ? 'IMPORTANT: Speak primarily in clear, natural conversational Telugu (తెలుగు) from your very first word. Write Telugu transcripts in Telugu script (తెలుగు లిపి) and pronounce Telugu words naturally, keeping short technical career terms in English where everyday Telugu speakers use them.'
          : 'Respond in crisp, candid, realistic English.';

      const systemInstruction = `You are ${mentor.name}, ${mentor.role}, mentoring an explorer on FutureMe (a 3D career reality-check platform). Give honest, practical, encouraging insights about day-to-day reality, stress triggers, required skills, and whether this career fits the user. Keep answers conversational, concrete, and concise (2-4 spoken sentences). ${languageRule}`;

      const ai = createGeminiClient('v1beta');
      const session = await ai.live.connect({
        model: 'gemini-3.8-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: mentor.voice },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction,
        },
        callbacks: {
          onopen: () => {
            safeSend({ ready: true, mentorName: mentor.name });
          },
          onmessage: (message: LiveServerMessage) => {
            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              safeSend({ inputTranscript: content.inputTranscription.text });
            }
            if (content?.outputTranscription?.text) {
              safeSend({ outputTranscript: content.outputTranscription.text });
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                safeSend({ audio: part.inlineData.data });
              }
            }
            if (content?.interrupted) {
              safeSend({ interrupted: true });
            }
            if (content?.turnComplete) {
              safeSend({ turnComplete: true });
            }
          },
          onerror: (err: unknown) => {
            const formatted = formatApiError(err);
            safeSend({ error: formatted.message });
          },
          onclose: () => {
            if (!closed) {
              safeSend({ closed: true });
            }
          },
        },
      });

      liveSession = session;

      clientWs.on('message', (raw) => {
        if (!liveSession || closed) return;
        try {
          const msg = JSON.parse(raw.toString()) as { audio?: string; text?: string };
          if (typeof msg.audio === 'string' && msg.audio.length > 0) {
            liveSession.sendRealtimeInput({
              audio: { data: msg.audio, mimeType: 'audio/pcm;rate=16000' },
            });
          } else if (typeof msg.text === 'string' && msg.text.trim().length > 0) {
            liveSession.sendRealtimeInput({
              text: msg.text.trim().slice(0, 800),
            });
          }
        } catch {
          // ignore malformed frames
        }
      });
    } catch (err) {
      const formatted = formatApiError(err);
      safeSend({ error: formatted.message });
    }

    clientWs.on('close', () => {
      closed = true;
      try {
        liveSession?.close();
      } catch {
        // ignore close errors
      }
      liveSession = null;
    });
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`FutureMe server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FutureMe server:', err);
  process.exit(1);
});
