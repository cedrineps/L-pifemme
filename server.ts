import 'dotenv/config';
import dns from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express, {type NextFunction, type Request, type Response} from 'express';
import {
  GoogleGenAI,
  ThinkingLevel,
  type Content,
  type GenerateContentResponse,
} from '@google/genai';

dns.setDefaultResultOrder('ipv4first');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const PRIMARY_MODEL = 'gemini-3.1-flash-lite';
const FALLBACK_MODEL = 'gemini-4-hydrogen';
const HEDGE_DELAY_MS = 1200;
const HARD_TIMEOUT_MS = 15000;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

const EPIFEMME_SYSTEM_INSTRUCTION = `Tu es la conseillère d'accueil de L'épifemme, institut de soin de la peau pour femmes à Serris (14 cours du Danube, 77700 Serris).
Fondatrice : Cédrine Pigeon-Schneider · Tél : 01 35 32 55 66 · E-mail : accueil@lepifemme.com · Horaires : lun–ven 9h–19h.
- Prise de rendez-vous à l'institut (diagnostic gratuit, suivis ou soins) : UNIQUEMENT directement sur ce site (formulaire de la section « Nous trouver » / bouton « Prendre RDV ») ou par téléphone au 01 35 32 55 66 (ou par e-mail à accueil@lepifemme.com). Ne dis JAMAIS qu'on prend rendez-vous à l'institut sur Doctolib.
- Partenariat Doctolib : Doctolib ne sert PAS à réserver les soins ou diagnostics de l'institut ; il sert uniquement à orienter vers un médecin partenaire si un avis médical est nécessaire (nos protocoles sont élaborés avec des médecins).
- Six moments de vie : Adolescence, Cycle menstruel, Peau adulte (30 ans), Grossesse (sans huiles essentielles ni rétinoïdes), Ménopause, Peaux matures.
- Diagnostic initial (~20 min, sous supervision médicale) et suivis réguliers 100 % gratuits, sans obligation d'achat.
- Soins en cabine (à prix accessibles) : Apaisant & hydratant, Purifiant doux, Accompagnement grossesse, Confort & fermeté.
- Gamme maison : Huile équilibrante (grasses), Huile nourrissante (sèches), Crème haute tolérance (atopiques), Crème hydratante légère (mixtes), Crème confort & fermeté (matures), Compléments Équilibre / Éclat & confort.
- Newsletter mensuelle sur le site. Nos soins ne remplacent pas un avis médical.
Réponds en français, avec douceur et précision, en 2 à 3 phrases courtes sans Markdown (** ou #). Pour réserver un rendez-vous à l'institut, invite toujours à utiliser le formulaire du site (« Nous trouver ») ou à appeler le 01 35 32 55 66. Pour tout problème relevant d'un avis médical, oriente vers un médecin (via notre partenariat Doctolib si besoin).`;

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey = '';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

function extractStatusCode(error: unknown): number | undefined {
  if (typeof error === 'object' && error !== null) {
    const maybeStatus = (error as {status?: unknown}).status;
    if (typeof maybeStatus === 'number') return maybeStatus;
    const maybeCode = (error as {code?: unknown}).code;
    if (typeof maybeCode === 'number') return maybeCode;
  }
  return undefined;
}

function isAbortOrTransientError(error: unknown): boolean {
  const status = extractStatusCode(error);
  if (status && status >= 500 && status < 600) return true;
  if (error instanceof Error) {
    const name = error.name.toLowerCase();
    const msg = error.message.toLowerCase();
    if (
      name.includes('abort') ||
      name.includes('timeout') ||
      msg.includes('abort') ||
      msg.includes('timeout') ||
      msg.includes('fetch failed') ||
      msg.includes('econnreset') ||
      msg.includes('etimedout') ||
      msg.includes('socket')
    ) {
      return true;
    }
  }
  return false;
}

function mapFriendlyError(error: unknown): {status: number; message: string} {
  const status = extractStatusCode(error);
  const raw = error instanceof Error ? error.message : String(error);

  if (
    status === 403 ||
    raw.includes('PERMISSION_DENIED') ||
    raw.includes('API_KEY_INVALID') ||
    (status === 400 && raw.toLowerCase().includes('api key'))
  ) {
    return {
      status: 502,
      message:
        'La configuration de la clé API nécessite une vérification dans Settings > Secrets.',
    };
  }

  if (status === 429 || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Trop de demandes simultanées. Patientez quelques secondes ou appelez le 01 35 32 55 66.',
    };
  }

  if (status === 404 || raw.includes('NOT_FOUND')) {
    return {
      status: 502,
      message: 'Le service de discussion est momentanément indisponible.',
    };
  }

  if (isAbortOrTransientError(error)) {
    return {
      status: 504,
      message:
        'La réponse met plus de temps que prévu. Merci de réessayer ou d’appeler le 01 35 32 55 66.',
    };
  }

  return {
    status: 500,
    message:
      'Une erreur est survenue lors de la réponse. Merci de réessayer dans un instant.',
  };
}

function validateMessages(raw: unknown): ChatMessageInput[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20) {
    return null;
  }

  const normalized: ChatMessageInput[] = [];
  for (const item of raw) {
    if (typeof item !== 'object' || item === null) return null;
    const role = (item as {role?: unknown}).role;
    const text = (item as {text?: unknown}).text;
    if (role !== 'user' && role !== 'assistant') return null;
    if (typeof text !== 'string') return null;
    const trimmed = text.trim();
    if (!trimmed || trimmed.length > 2000) return null;
    normalized.push({role, text: trimmed});
  }

  if (normalized[normalized.length - 1]?.role !== 'user') {
    return null;
  }

  return normalized;
}

function openFastestStream(
  ai: GoogleGenAI,
  contents: Content[]
): Promise<AsyncGenerator<GenerateContentResponse, void, unknown>> {
  const startModel = (model: string) =>
    ai.models.generateContentStream({
      model,
      contents,
      config: {
        systemInstruction: EPIFEMME_SYSTEM_INSTRUCTION,
        thinkingConfig: {
          thinkingLevel:
            model === 'gemini-3.1-flash-lite'
              ? ThinkingLevel.MINIMAL
              : ThinkingLevel.LOW,
        },
      },
    });

  return new Promise((resolve, reject) => {
    let settled = false;
    let activeCount = 1;
    let lastError: unknown;
    let hedgeTimer: ReturnType<typeof setTimeout> | null = null;
    let hardTimer: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      if (hedgeTimer) clearTimeout(hedgeTimer);
      if (hardTimer) clearTimeout(hardTimer);
    };

    const handleAttempt = (
      promise: Promise<AsyncGenerator<GenerateContentResponse, void, unknown>>
    ) => {
      promise
        .then((stream) => {
          if (!settled) {
            settled = true;
            cleanup();
            resolve(stream);
          } else {
            void stream.return?.(undefined);
          }
        })
        .catch((err) => {
          lastError = err;
          activeCount -= 1;
          const status = extractStatusCode(err);
          const isFatal =
            status === 400 ||
            status === 401 ||
            status === 403 ||
            status === 429;
          if (!settled && (isFatal || activeCount <= 0)) {
            settled = true;
            cleanup();
            reject(lastError);
          }
        });
    };

    handleAttempt(startModel(PRIMARY_MODEL));

    hedgeTimer = setTimeout(() => {
      if (settled) return;
      activeCount += 1;
      handleAttempt(startModel(FALLBACK_MODEL));
    }, HEDGE_DELAY_MS);

    hardTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      const timeoutErr = new Error('Upstream Gemini timeout');
      timeoutErr.name = 'TimeoutError';
      reject(timeoutErr);
    }, HARD_TIMEOUT_MS);
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '64kb'}));

  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError) {
      res.status(400).json({error: 'Requête JSON invalide.'});
      return;
    }
    next(err);
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const messages = validateMessages(
      (req.body as {messages?: unknown} | undefined)?.messages
    );
    if (!messages) {
      res.status(400).json({
        error: 'Merci de saisir un message valide (2 000 caractères maximum).',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Le service de discussion est momentanément indisponible. Vous pouvez nous joindre au 01 35 32 55 66.',
      });
      return;
    }

    const contents: Content[] = messages.slice(-9).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{text: m.text}],
    }));

    let clientClosed = false;
    res.on('close', () => {
      if (!res.writableFinished) {
        clientClosed = true;
      }
    });

    let streamResponse: AsyncGenerator<GenerateContentResponse, void, unknown>;
    try {
      streamResponse = await openFastestStream(ai, contents);
    } catch (err) {
      if (clientClosed) return;
      const mapped = mapFriendlyError(err);
      console.error('Erreur /api/chat:', mapped.status, err);
      res.status(mapped.status).json({error: mapped.message});
      return;
    }

    if (clientClosed) {
      void streamResponse.return?.(undefined);
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let emittedChars = 0;

    try {
      for await (const chunk of streamResponse) {
        if (clientClosed) {
          void streamResponse.return?.(undefined);
          break;
        }
        const delta = chunk.text;
        if (delta) {
          emittedChars += delta.length;
          res.write(`data: ${JSON.stringify({chunk: delta})}\n\n`);
        }
      }

      if (!clientClosed && !res.writableEnded) {
        if (emittedChars === 0) {
          res.write(
            `data: ${JSON.stringify({
              error:
                'Aucune réponse n’a pu être générée pour le moment. Merci de réessayer.',
            })}\n\n`
          );
        }
        res.write('data: [DONE]\n\n');
        res.end();
      }
    } catch (streamError) {
      console.error('Erreur stream /api/chat:', streamError);
      if (!clientClosed && !res.writableEnded) {
        const mapped = mapFriendlyError(streamError);
        res.write(`data: ${JSON.stringify({error: mapped.message})}\n\n`);
        res.write('data: [DONE]\n\n');
        res.end();
      }
    }
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true});
  });

  const isTsxDev =
    process.env.npm_lifecycle_event === 'dev' ||
    process.execArgv.some((arg) => arg.includes('tsx'));
  const distDir = path.resolve(__dirname, 'dist');
  const indexHtml = path.join(distDir, 'index.html');
  const isProd =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    (!isTsxDev && fs.existsSync(indexHtml));

  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build introuvable.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`L'épifemme server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Échec du démarrage du serveur :', error);
  process.exit(1);
});
