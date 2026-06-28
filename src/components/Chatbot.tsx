import { MessageSquare, Send, ShieldCheck, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ChatMessage, ChatTopic } from '../hooks/useChatbot';

type Props = {
  open: boolean;
  setOpen: (next: boolean) => void;
  messages: ChatMessage[];
  typing: boolean;
  unread: boolean;
  setUnread: (next: boolean) => void;
  input: string;
  setInput: (next: string) => void;
  onOption: (option: ChatTopic) => void;
  onSubmit: (e: React.FormEvent) => void;
  t: {
    botTitle: string;
    botStatus: string;
    botOptionDrone: string;
    botOptionGold: string;
    botOptionKraftstoff: string;
    botOptionExpansion: string;
    botOptionCall: string;
    botInputPlaceholder: string;
    quickStartHeader: string;
  };
};

export function Chatbot(props: Props) {
  const { open, setOpen, messages, typing, unread, setUnread, input, setInput, onOption, onSubmit, t } = props;
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message.
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  return (
    <div id="discrete-b2b-chatbot" className="fixed bottom-6 right-6 z-50 font-sans">
      <button
        type="button"
        onClick={() => {
          setOpen(!open);
          setUnread(false);
        }}
        className="w-14 h-14 rounded-full bg-slate border border-gold text-gold-light hover:text-white flex items-center justify-center shadow-[0_0_25px_rgba(197,168,128,0.25)] hover:shadow-[0_0_35px_rgba(197,168,128,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 relative cursor-pointer group"
        aria-label={open ? 'Close chat' : t.botTitle}
        aria-expanded={open}
      >
        {open ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 animate-pulse" aria-hidden="true" />}
        {unread && !open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full border-2 border-slate" aria-hidden="true"></span>
        )}
      </button>

      {unread && !open && (
        <div
          onClick={() => {
            setOpen(true);
            setUnread(false);
          }}
          className="absolute bottom-1 right-16 mr-2 bg-slate border border-gold/40 text-bg text-xs py-2 px-3.5 rounded-xl rounded-br-none whitespace-nowrap shadow-xl animate-bounce cursor-pointer flex items-center gap-2 font-medium"
          role="button"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>{t.botTitle}</span>
        </div>
      )}

      {open && (
        <div className="absolute bottom-18 right-0 w-[380px] max-w-[90vw] h-[520px] rounded-2xl bg-slate/98 backdrop-blur-xl border border-gold/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden">
          <header className="p-4 bg-gradient-to-r from-stone-900 to-[#121110] border-b border-gold/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-bg/10 border border-gold/40 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-sm text-bg tracking-wide flex items-center gap-1.5">
                  {t.botTitle}
                  <span className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-1 py-0.2 rounded font-mono uppercase">
                    Discretion
                  </span>
                </h4>
                <p className="text-[10px] text-gray-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {t.botStatus}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-bg p-1 rounded-full hover:bg-white/5 transition"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </header>

          <div
            ref={scrollRef}
            id="chat-message-area"
            className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(197,168,128,0.2) transparent' }}
          >
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-md text-left ${
                    msg.sender === 'user'
                      ? 'bg-gold text-slate rounded-br-none font-medium'
                      : 'bg-white/5 text-gray-200 border border-white/10 rounded-bl-none'
                  }`}
                >
                  {msg.text.split('\n').map((paragraph, pIdx) => {
                    const parts: React.ReactNode[] = [];
                    const boldRe = /\*\*(.+?)\*\*/g;
                    let last = 0;
                    let m: RegExpExecArray | null;
                    while ((m = boldRe.exec(paragraph)) !== null) {
                      if (m.index > last) parts.push(paragraph.substring(last, m.index));
                      parts.push(
                        <strong key={m.index} className="text-gold-light font-bold">
                          {m[1]}
                        </strong>,
                      );
                      last = boldRe.lastIndex;
                    }
                    if (last < paragraph.length) parts.push(paragraph.substring(last));
                    return (
                      <p key={pIdx} className={pIdx > 0 ? 'mt-2' : ''}>
                        {parts.length > 0 ? parts : paragraph}
                      </p>
                    );
                  })}

                  {msg.id === 'welcome' && (
                    <div className="mt-4 pt-3.5 border-t border-white/10 space-y-2">
                      <p className="text-[10px] uppercase tracking-wider text-amber-300 font-bold mb-2">{t.quickStartHeader}</p>
                      <div className="grid grid-cols-1 gap-1.5">
                        {(
                          [
                            { emoji: '💼', label: t.botOptionDrone, key: 'drone' as const },
                            { emoji: '🏢', label: t.botOptionGold, key: 'gold' as const },
                            { emoji: '🌍', label: t.botOptionKraftstoff, key: 'kraftstoff' as const },
                            { emoji: '📈', label: t.botOptionExpansion, key: 'expansion' as const },
                            { emoji: '📞', label: t.botOptionCall, key: 'call' as const, accent: true },
                          ] as const
                        ).map((q) => (
                          <button
                            key={q.key}
                            type="button"
                            onClick={() => onOption(q.key)}
                            className={`w-full flex items-center gap-2.5 p-2 rounded-xl border text-left transition duration-200 group cursor-pointer ${
                              'accent' in q && q.accent
                                ? 'bg-amber-500/10 border-amber-500/20 hover:border-amber-400/60 hover:bg-amber-500/20'
                                : 'bg-white/5 border-white/10 hover:border-gold/60 hover:bg-gold/10'
                            }`}
                          >
                            <span className="text-sm shrink-0">{q.emoji}</span>
                            <span className={`font-serif font-semibold text-xs ${'accent' in q && q.accent ? 'text-amber-300' : 'text-gold-light'} group-hover:text-white`}>
                              {q.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <span className={`block text-[8px] mt-1.5 text-right ${msg.sender === 'user' ? 'text-slate/60' : 'text-gray-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-none px-4 py-3 shadow-md flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 rounded-full bg-gold animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-2 bg-black/40 border-t border-white/5 flex gap-1.5 overflow-x-auto select-none no-scrollbar">
            {(['drone', 'gold', 'kraftstoff', 'expansion', 'call'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => onOption(k)}
                className="shrink-0 text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 hover:border-gold/60 hover:bg-gold/10 text-gray-300 hover:text-gold-light transition duration-200 cursor-pointer"
              >
                {k === 'drone'
                  ? t.botOptionDrone
                  : k === 'gold'
                    ? t.botOptionGold
                    : k === 'kraftstoff'
                      ? t.botOptionKraftstoff
                      : k === 'expansion'
                        ? t.botOptionExpansion
                        : t.botOptionCall}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="p-3 bg-slate border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.botInputPlaceholder}
              className="flex-1 bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-bg placeholder-gray-400 focus:outline-none transition"
              aria-label="Chat message"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-8 h-8 rounded-xl bg-gold disabled:bg-gold/30 text-slate disabled:text-stone-600 flex items-center justify-center transition cursor-pointer hover:scale-105 active:scale-95 shrink-0"
              aria-label="Send"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}