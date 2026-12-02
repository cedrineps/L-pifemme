import {useEffect, useRef, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  MessageSquare,
  Minus,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Bonjour et bienvenue chez L’épifemme. Je réponds à vos questions sur le diagnostic gratuit, nos soins en cabine, nos produits et l’institut à Serris.',
};

const SUGGESTED_QUESTIONS = [
  'Le diagnostic est-il gratuit ?',
  'Quels soins pendant la grossesse ?',
  'Vos horaires à Serris ?',
  'Comment prendre rendez-vous ?',
];

const REQUEST_TIMEOUT_MS = 22000;

export function ChatbotToast() {
  const [isOpen, setIsOpen] = useState(false);
  const [isToastDismissed, setIsToastDismissed] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({
        behavior: streamingMsgId ? 'auto' : 'smooth',
      });
    }
  }, [isOpen, messages, isLoading, streamingMsgId]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const assistantMsgId = `assistant-${Date.now() + 1}`;
    const nextHistory = [...messages, userMsg];

    setMessages(nextHistory);
    setInput('');
    setErrorMsg(null);
    setIsLoading(true);
    setStreamingMsgId(null);

    let accumulated = '';
    let assistantMessageInserted = false;

    const appendChunk = (chunkText: string) => {
      accumulated += chunkText;
      if (!assistantMessageInserted) {
        assistantMessageInserted = true;
        setStreamingMsgId(assistantMsgId);
        setMessages((prev) => [
          ...prev,
          {id: assistantMsgId, role: 'assistant', text: accumulated},
        ]);
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId ? {...m, text: accumulated} : m
          )
        );
      }
    };

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .slice(-16)
        .map(({role, text}) => ({role, text}));

      const response = await fetch('/api/chat', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({messages: apiMessages}),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('text/event-stream')) {
        const data = (await response.json().catch(() => ({}))) as {
          reply?: string;
          error?: string;
        };
        if (response.ok && data.reply) {
          appendChunk(data.reply);
          return;
        }
        if (data.error) {
          throw new Error(data.error);
        }
        if (
          response.url.includes('__cookie_check') ||
          response.status === 401 ||
          response.status === 403
        ) {
          throw new Error(
            'La discussion en ligne nécessite d’autoriser les cookies sur cette page (ou d’ouvrir le site dans un nouvel onglet). Vous pouvez aussi nous joindre au 01 35 32 55 66.'
          );
        }
        throw new Error(
          'La discussion instantanée est indisponible depuis cette adresse. Vous pouvez prendre rendez-vous dans la section « Nous trouver » ou au 01 35 32 55 66.'
        );
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('La connexion de réponse a été interrompue.');
      }

      const decoder = new TextDecoder();
      let buffer = '';
      let streamDone = false;

      while (!streamDone) {
        const {done, value} = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, {stream: true});
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const eventBlock of events) {
          const lines = eventBlock.split('\n');
          for (const line of lines) {
            if (!line.startsWith('data:')) continue;
            const payload = line.slice(5).trim();
            if (!payload) continue;
            if (payload === '[DONE]') {
              streamDone = true;
              break;
            }

            let parsed: {chunk?: string; error?: string} | null = null;
            try {
              parsed = JSON.parse(payload) as {chunk?: string; error?: string};
            } catch {
              continue;
            }

            if (parsed.error) {
              throw new Error(parsed.error);
            }
            if (parsed.chunk) {
              appendChunk(parsed.chunk);
            }
          }
        }
      }

      if (!accumulated.trim()) {
        throw new Error(
          'Aucune réponse n’a pu être reçue. Merci de réessayer.'
        );
      }
    } catch (err) {
      if (assistantMessageInserted && !accumulated.trim()) {
        setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
      }
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorMsg(
          'Le délai de réponse a été dépassé. Merci de réessayer ou d’appeler le 01 35 32 55 66.'
        );
      } else {
        const fallback =
          err instanceof Error
            ? err.message
            : 'Une erreur est survenue. Merci de réessayer.';
        setErrorMsg(fallback);
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setIsLoading(false);
      setStreamingMsgId(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    abortControllerRef.current?.abort();
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg(null);
    setIsLoading(false);
    setStreamingMsgId(null);
    setInput('');
    inputRef.current?.focus();
  };

  const hasUserMessages = messages.some((m) => m.role === 'user');
  const showWaitingIndicator = isLoading && !streamingMsgId;

  return (
    <aside
      aria-label="Conseillère L'épifemme en ligne"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-[calc(100vw-2rem)]"
    >
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Discussion avec L'épifemme"
          className="w-[min(390px,calc(100vw-2rem))] h-[min(540px,calc(100vh-2.5rem))] flex flex-col bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] shadow-[0_14px_40px_rgba(30,29,26,0.16)] overflow-hidden"
        >
          {/* En-tête de la fenêtre toast */}
          <div className="px-4 py-3 bg-[#2C4033] text-[#FAF8F4] flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#B9D4BE] shrink-0"
                />
                <p className="font-display text-lg leading-none font-normal truncate">
                  Conseillère L’épifemme
                </p>
              </div>
              <p className="mt-1 text-[11px] text-[#FAF8F4]/80 truncate">
                Questions sur nos soins, diagnostics &amp; horaires
              </p>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {hasUserMessages && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Nouvelle conversation"
                  title="Nouvelle conversation"
                  className="p-2 text-[#FAF8F4]/80 hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10 rounded-[2px] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Réduire la discussion"
                title="Réduire"
                className="p-2 text-[#FAF8F4]/80 hover:text-[#FAF8F4] hover:bg-[#FAF8F4]/10 rounded-[2px] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Fil de conversation */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F2EDE4]/45">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed rounded-[2px] whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#2C4033] text-[#FAF8F4]'
                      : 'bg-[#FAF8F4] text-[#1E1D1A] border border-[#DDD6C9]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {!hasUserMessages && !isLoading && (
              <div className="pt-1 flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendMessage(q)}
                    className="text-left text-xs text-[#2C4033] bg-[#FAF8F4] border border-[#DDD6C9] hover:border-[#2C4033] px-2.5 py-1.5 rounded-[2px] transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {showWaitingIndicator && (
              <div className="flex justify-start">
                <div
                  aria-label="Réponse en cours"
                  className="px-3.5 py-3 bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2C4033]/70 animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2C4033]/70 animate-pulse [animation-delay:180ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2C4033]/70 animate-pulse [animation-delay:360ms]" />
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 rounded-[2px] border border-[#8B3A3A]/30 bg-[#FAF8F4] text-xs text-[#6E2626]"
              >
                <AlertCircle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{errorMsg}</span>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Barre d'action rapide */}
          <div className="px-4 py-2 bg-[#FAF8F4] border-t border-[#DDD6C9] flex items-center justify-between gap-2 text-[11px] text-[#5F5A52] shrink-0">
            <span>Nos soins ne remplacent pas un avis médical.</span>
            <a
              href="#venir"
              onClick={() => setIsOpen(false)}
              className="font-medium text-[#2C4033] hover:underline whitespace-nowrap shrink-0"
            >
              Prendre RDV
            </a>
          </div>

          {/* Saisie utilisateur */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#FAF8F4] border-t border-[#DDD6C9] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez votre question…"
              aria-label="Votre question pour L'épifemme"
              maxLength={2000}
              disabled={isLoading}
              className="flex-1 px-3 py-2 text-sm text-[#1E1D1A] bg-[#F2EDE4]/50 border border-[#DDD6C9] rounded-[2px] focus:border-[#2C4033] focus:bg-[#FAF8F4] focus:outline-none min-h-[42px]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Envoyer la question"
              className="inline-flex items-center justify-center w-[42px] h-[42px] bg-[#2C4033] text-[#FAF8F4] rounded-[2px] hover:bg-[#213127] disabled:opacity-45 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : isToastDismissed ? (
        <button
          type="button"
          onClick={() => {
            setIsToastDismissed(false);
            setIsOpen(true);
          }}
          aria-label="Ouvrir la discussion avec la conseillère L'épifemme"
          className="inline-flex items-center gap-2.5 px-4 py-3 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] hover:bg-[#213127] border border-[#213127] rounded-[2px] shadow-[0_8px_24px_rgba(30,29,26,0.18)] transition-colors cursor-pointer min-h-[44px]"
        >
          <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Une question ?</span>
        </button>
      ) : (
        <div
          role="status"
          aria-live="polite"
          className="w-[min(320px,calc(100vw-2rem))] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] shadow-[0_10px_30px_rgba(30,29,26,0.14)] p-4"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles
                className="w-4 h-4 text-[#2C4033] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[#2C4033]">
                Conseillère L’épifemme
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsToastDismissed(true)}
              aria-label="Réduire la notification"
              className="p-1 -m-1 text-[#5F5A52] hover:text-[#1E1D1A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-2 text-sm text-[#1E1D1A] leading-snug">
            Une question sur le diagnostic gratuit, nos soins ou vos besoins du
            moment ?
          </p>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FAF8F4] bg-[#2C4033] hover:bg-[#213127] rounded-[2px] transition-colors cursor-pointer min-h-[40px]"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Poser une question</span>
          </button>
        </div>
      )}
    </aside>
  );
}
