import { useCallback, useEffect, useState } from 'react';
import type { Lang } from './useLang';

export type ChatTopic = 'drone' | 'gold' | 'kraftstoff' | 'expansion' | 'call';

export type ChatMessage = {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
};

type ReplyMap = Record<ChatTopic | 'unknown', string>;

const TYPING_DELAY_MS = 900;

/**
 * Intent router. Each topic has a small set of weight-1 keywords. We score by
 * how many keywords match the normalized query. Ties broken by the order
 * below (drone < gold < kraftstoff < expansion < call). The `call` topic has
 * the weakest keywords so we only fall back to it when nothing else hits.
 */
function classify(query: string): ChatTopic | 'unknown' {
  const q = query.toLowerCase();
  const buckets: { topic: ChatTopic; keywords: string[] }[] = [
    { topic: 'drone', keywords: ['drone', 'drohne', 'flug', 'flugtaxi', 'taxi', 'evtol', 'saudi', 'aviation', 'ksa', 'königshaus', 'jet'] },
    { topic: 'gold', keywords: ['gold', 'loi', 'barren', 'paris', 'edelmetall', 'physisch', 'dore'] },
    { topic: 'kraftstoff', keywords: ['kraftstoff', 'adgreen', 'generator', 'hybrid', 'strom', 'akku', 'batterie', 'life', 'energie', 'leistung'] },
    { topic: 'expansion', keywords: ['expans', 'steuer', 'gmbh', 'firma', 'gründ', 'international', 'kosovo', 'dach', 'dubai', 'vae', 'markt'] },
    { topic: 'call', keywords: ['gespräch', 'termin', 'anruf', 'beratung', 'telefon', 'kontakt', 'rückruf', 'callback'] },
  ];
  let best: { topic: ChatTopic | 'unknown'; score: number } = { topic: 'unknown', score: 0 };
  for (const b of buckets) {
    let score = 0;
    for (const kw of b.keywords) {
      if (kw && q.includes(kw)) score++;
    }
    if (score > best.score) best = { topic: b.topic, score };
  }
  return best.score > 0 ? best.topic : 'unknown';
}

export function useChatbot(lang: Lang, welcome: string, replies: ReplyMap) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(true);

  // Reset welcome message when language changes.
  useEffect(() => {
    setMessages([{ id: 'welcome', sender: 'bot', text: welcome, timestamp: new Date() }]);
  }, [welcome]);

  const addBotReply = useCallback(
    (text: string) => {
      setTyping(true);
      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: 'bot-' + Date.now(), sender: 'bot', text, timestamp: new Date() },
        ]);
        setTyping(false);
      }, TYPING_DELAY_MS);
    },
    [],
  );

  const handleOption = useCallback(
    (option: ChatTopic) => {
      // Re-use the reply map. We don't echo the option label as a user bubble;
      // instead we show the reply directly with a synthesized question.
      const userText =
        lang === 'de'
          ? `Erkundige mich nach: ${option}`
          : `Asking about: ${option}`;
      setMessages((prev) => [
        ...prev,
        { id: 'user-' + Date.now(), sender: 'user', text: userText, timestamp: new Date() },
      ]);
      addBotReply(replies[option]);
    },
    [lang, addBotReply, replies],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const text = input.trim();
      if (!text) return;
      setInput('');
      setMessages((prev) => [
        ...prev,
        { id: 'user-' + Date.now(), sender: 'user', text, timestamp: new Date() },
      ]);
      const topic = classify(text);
      addBotReply(replies[topic]);
    },
    [input, addBotReply, replies],
  );

  const toggleOpen = useCallback(() => {
    setOpen((v) => !v);
    setUnread(false);
  }, []);

  return {
    open,
    setOpen,
    messages,
    setMessages,
    input,
    setInput,
    typing,
    unread,
    setUnread,
    handleOption,
    handleSubmit,
    toggleOpen,
  };
}