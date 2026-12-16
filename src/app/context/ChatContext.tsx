'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatContextType {
  messages: Message[];
  isLoading: boolean;
  isStreaming: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
  isConfigured: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const WELCOME: Message = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! 👋 I'm Sami's AI assistant. Ask me about his **experience**, **projects**, **skills** or how to **hire** him.",
  timestamp: new Date(0),
};

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [isLoading, setIsLoading] = useState(false); // waiting for first token
  const [isStreaming, setIsStreaming] = useState(false); // tokens arriving
  const [error, setError] = useState<string | null>(null);
  const messagesRef = useRef<Message[]>(messages);
  messagesRef.current = messages;

  const sendMessage = useCallback(async (content: string) => {
    const text = content.trim();
    if (!text) return;
    setError(null);

    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };
    const history = [...messagesRef.current, userMessage];
    setMessages(history);
    setIsLoading(true);

    const assistantId = `a-${Date.now()}`;
    let started = false;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history
            .filter((m) => m.id !== 'welcome')
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        setError(data.error || 'Something went wrong. Please try again.');
        return;
      }

      // Stream tokens into a single assistant message
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let answer = '';

      if (!reader) {
        answer = await response.text();
      } else {
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          answer += decoder.decode(value, { stream: true });
          if (!started) {
            started = true;
            setIsLoading(false);
            setIsStreaming(true);
            setMessages((prev) => [
              ...prev,
              { id: assistantId, role: 'assistant', content: answer, timestamp: new Date() },
            ]);
          } else {
            const snapshot = answer;
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, content: snapshot } : m))
            );
          }
        }
      }

      if (!started) {
        setMessages((prev) => [
          ...prev,
          {
            id: assistantId,
            role: 'assistant',
            content: answer.trim() || "Sorry, I couldn't get an answer. Please try again.",
            timestamp: new Date(),
          },
        ]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error. Please try again.');
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([WELCOME]);
    setError(null);
  }, []);

  return (
    <ChatContext.Provider
      value={{ messages, isLoading, isStreaming, error, sendMessage, clearMessages, isConfigured: true }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within ChatProvider');
  return context;
}
