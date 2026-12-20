import React, { useState, useRef, useEffect } from 'react';
import { FAQS } from '../data/cv';

type Message = { from: 'bot' | 'user'; text: string };

type DragState = {
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: 'bot', text: "Hi — I'm BOJI. Ask me anything about Lanze's CV or pick a FAQ." }
  ]);
  const [value, setValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [iconPosition, setIconPosition] = useState({ x: 0, y: 0 });
  const [isIconDragging, setIsIconDragging] = useState(false);
  const iconDragRef = useRef<DragState | null>(null);
  const clickAllowedRef = useRef(true);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    if (iconPosition.x === 0 && iconPosition.y === 0) {
      setIconPosition({
        x: window.innerWidth - 92,
        y: window.innerHeight - 140,
      });
    }
  }, [iconPosition.x, iconPosition.y]);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      if (!iconDragRef.current) return;
      const nextX = iconDragRef.current.offsetX + event.clientX - iconDragRef.current.startX;
      const nextY = iconDragRef.current.offsetY + event.clientY - iconDragRef.current.startY;
      setIconPosition({
        x: Math.min(window.innerWidth - 76, Math.max(16, nextX)),
        y: Math.min(window.innerHeight - 76, Math.max(16, nextY)),
      });
      const moved = Math.hypot(event.clientX - iconDragRef.current.startX, event.clientY - iconDragRef.current.startY);
      if (moved > 4) clickAllowedRef.current = false;
    };
    const handleUp = () => {
      iconDragRef.current = null;
      setIsIconDragging(false);
    };
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  async function send(q: string) {
    const prompt = q.trim();
    if (!prompt || isLoading) return;
    const userMsg: Message = { from: 'user', text: q };
    setMessages(m => [...m, userMsg]);
    setValue('');
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt }),
      });
      const result: unknown = await response.json();
      if (!response.ok || !result || typeof result !== 'object' || !('answer' in result) || typeof result.answer !== 'string') {
        throw new Error(result && typeof result === 'object' && 'error' in result && typeof result.error === 'string' ? result.error : 'BOJI could not answer. Please retry.');
      }
      setMessages(m => [...m, { from: 'bot', text: result.answer as string }]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'BOJI could not answer. Please retry.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {/* BOJI floating icon */}
      <button
        aria-label="Open BOJI chat"
        onClick={() => { if (clickAllowedRef.current) setOpen(true); clickAllowedRef.current = true; }}
        onMouseDown={(event) => {
          if (event.button !== 0) return;
          iconDragRef.current = {
            startX: event.clientX,
            startY: event.clientY,
            offsetX: iconPosition.x,
            offsetY: iconPosition.y,
          };
          setIsIconDragging(true);
          clickAllowedRef.current = true;
        }}
        className={`fixed z-50 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 shadow-2xl transition-transform ${isIconDragging ? 'cursor-grabbing scale-105' : 'cursor-grab hover:scale-110'}`}
        style={{ top: iconPosition.y, left: iconPosition.x, animation: 'boji-bob 3s infinite, boji-glow 2.8s infinite' }}
      >
        <span className="sr-only">Open BOJI</span>
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/95 overflow-hidden">
          <img src="/boji.gif" alt="BOJI" className="h-full w-full object-cover" />
        </div>
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900/95 p-5 text-slate-100 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-full bg-white/10">
                  <img src="/boji2.png" alt="BOJI" className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="font-semibold">BOJI — Resume assistant</div>
                  <div className="text-xs text-slate-400">Answers grounded in Lanze’s portfolio details</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="text-sm text-slate-400" onClick={() => { setMessages([{ from: 'bot', text: "Hi — I'm BOJI. Ask me anything about Lanze's CV or pick a FAQ." }]); setValue(''); }}>Reset</button>
                <button onClick={() => setOpen(false)} className="rounded bg-white/6 px-3 py-1 text-sm">Close</button>
              </div>
            </div>

            <div className="mt-5 max-h-72 overflow-auto rounded-2xl border border-white/10 p-4">
              {messages.map((m, idx) => (
                <div key={idx} className={`mb-4 flex ${m.from === 'bot' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`${m.from === 'bot' ? 'bg-white/10 text-slate-100' : 'bg-sky-400 text-slate-900'} max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed`}>{m.text}</div>
                </div>
              ))}
              {isLoading && <p className="text-sm text-slate-400" role="status">BOJI is thinking…</p>}
              {error && <p className="text-sm text-rose-300" role="alert">{error}</p>}
              <div ref={bottomRef} />
            </div>

            <div className="mt-4 flex gap-3">
              <input
                value={value}
                onChange={e => setValue(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') void send(value); }}
                maxLength={1200}
                aria-label="Ask BOJI a question"
                placeholder="Ask about education, skills, experience..."
                className="flex-1 rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm outline-none"
              />
              <button onClick={() => void send(value)} disabled={isLoading || !value.trim()} className="rounded-2xl bg-sky-400 px-4 py-3 font-semibold text-slate-900 disabled:opacity-50">{isLoading ? 'Thinking…' : 'Send'}</button>
            </div>

            <div className="mt-4 space-y-2">
              <div className="text-xs text-slate-400">FAQs</div>
              <div className="flex flex-wrap gap-2">
                {FAQS.map((f) => (
                  <button key={f} onClick={() => send(f)} className="rounded-full bg-white/5 px-3 py-2 text-xs text-slate-200">{f}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
