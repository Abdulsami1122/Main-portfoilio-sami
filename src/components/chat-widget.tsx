'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles, RotateCcw } from 'lucide-react';
import { useChat } from '@/app/context/ChatContext';

const SUGGESTIONS = [
  "What's Sami's latest work?",
  'What is his tech stack?',
  'Show me his projects',
  'How can I hire him?',
];

/* ---------- Tiny, safe Markdown renderer (bold, links, bullets) ---------- */
const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/)/i;

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // [label](url) | **bold** | bare URL
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s)]+)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    const [, label, url, bold, bare] = match;
    const href = url ?? bare;

    if (href && SAFE_URL.test(href)) {
      const external = /^https?:/i.test(href);
      nodes.push(
        <a
          key={key}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2 decoration-blue-600/30 hover:decoration-blue-600 break-all"
        >
          {label ?? href}
        </a>
      );
    } else if (bold) {
      nodes.push(
        <strong key={key} className="font-semibold text-foreground">
          {bold}
        </strong>
      );
    } else {
      nodes.push(match[0]);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function Markdown({ text }: { text: string }) {
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];

  const flushList = () => {
    if (!list.length) return;
    const items = list;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="space-y-1 pl-1">
        {items.map((item, idx) => (
          <li key={idx} className="flex gap-2">
            <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
            <span>{renderInline(item, `li-${blocks.length}-${idx}`)}</span>
          </li>
        ))}
      </ul>
    );
    list = [];
  };

  text.split('\n').forEach((raw, idx) => {
    const line = raw.trim();
    const bullet = line.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
    if (bullet) {
      list.push(bullet[1]);
      return;
    }
    flushList();
    if (!line) return;
    const heading = line.replace(/^#{1,6}\s+/, '');
    blocks.push(
      <p
        key={`p-${idx}`}
        className={`[font-size:inherit] leading-relaxed ${heading !== line ? 'font-semibold text-foreground' : 'text-inherit'}`}
      >
        {renderInline(heading, `p-${idx}`)}
      </p>
    );
  });
  flushList();

  return <div className="space-y-2">{blocks}</div>;
}

/* ---------------------------------- Widget ---------------------------------- */
export function ChatWidget() {
  const { messages, isLoading, isStreaming, error, sendMessage, clearMessages } = useChat();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const busy = isLoading || isStreaming;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: isStreaming ? 'auto' : 'smooth' });
  }, [messages, isLoading, isStreaming]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const ask = (text: string) => {
    if (!text.trim() || busy) return;
    setInput('');
    void sendMessage(text);
  };

  const showSuggestions = messages.length <= 1 && !busy;

  return (
    <>
      {/* Launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="launcher"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center cursor-pointer"
            aria-label="Open AI assistant"
            title="Chat with Sami's AI assistant"
          >
            <span className="absolute inset-0 rounded-full bg-blue-500/40 animate-ping [animation-duration:2.5s]" />
            <MessageCircle size={24} className="relative" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.button
              key="backdrop"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 cursor-default bg-black/30 backdrop-blur-xs"
              aria-label="Close chat"
            />

            {/* Window */}
            <motion.div
              key="window"
              role="dialog"
              aria-modal="true"
              aria-label="Chat with AI"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              style={{ transformOrigin: 'bottom right' }}
              className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[400px] h-[78vh] sm:h-[600px] max-h-[calc(100dvh-24px)] bg-background text-foreground rounded-2xl shadow-2xl flex flex-col border border-border overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4.5 h-4.5" />
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm leading-tight">Sami&apos;s AI Assistant</div>
                    <div className="text-[11px] text-blue-100 truncate">
                      {busy ? 'Typing…' : 'Online · replies instantly'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={clearMessages}
                    className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
                    aria-label="New chat"
                    title="New chat"
                  >
                    <RotateCcw size={16} />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
                    aria-label="Close chat"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3 bg-muted/30">
                {messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  const isLive = isStreaming && idx === messages.length - 1 && !isUser;
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[86%] px-3.5 py-2.5 rounded-2xl text-[13px] sm:text-sm leading-relaxed shadow-2xs ${
                          isUser
                            ? 'bg-blue-600 text-white rounded-br-md'
                            : 'bg-card border border-border text-foreground/90 rounded-bl-md'
                        }`}
                      >
                        {isUser ? (
                          <span className="whitespace-pre-wrap break-words">{msg.content}</span>
                        ) : (
                          <>
                            <Markdown text={msg.content} />
                            {isLive && (
                              <span className="inline-block w-1.5 h-4 ml-0.5 align-middle bg-blue-500 animate-pulse rounded-sm" />
                            )}
                          </>
                        )}
                      </div>
                    </motion.div>
                  );
                })}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-card border border-border px-4 py-3 rounded-2xl rounded-bl-md shadow-2xs flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-blue-500"
                          animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {showSuggestions && (
                  <div className="pt-1 flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s, i) => (
                      <motion.button
                        key={s}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        onClick={() => ask(s)}
                        className="px-3 py-1.5 rounded-full border border-blue-600/25 bg-blue-600/5 text-blue-700 dark:text-blue-300 text-xs font-medium hover:bg-blue-600/10 transition-colors cursor-pointer"
                      >
                        {s}
                      </motion.button>
                    ))}
                  </div>
                )}

                {error && (
                  <div className="flex justify-center">
                    <div className="bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 px-3.5 py-2 rounded-xl text-xs">
                      {error}
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
                className="p-3 border-t border-border shrink-0 bg-background"
              >
                <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 pl-3.5 pr-1.5 py-1.5 focus-within:ring-2 focus-within:ring-blue-500/50 transition-shadow">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Sami's experience, stack, projects…"
                    maxLength={4000}
                    className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none min-w-0"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    type="submit"
                    disabled={busy || !input.trim()}
                    className="w-9 h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
                    aria-label="Send message"
                  >
                    <Send size={16} />
                  </motion.button>
                </div>
                <p className="mt-1.5 text-center text-[10px] text-muted-foreground">
                  AI answers are based on Sami&apos;s portfolio information.
                </p>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
