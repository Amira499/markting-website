
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Megaphone, Target } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatMessage } from "./chat-message";
import { handleOffTopicQueries } from "@/ai/flows/handle-off-topic-queries-flow";
import { receiveMarketingAdvice } from "@/ai/flows/receive-marketing-advice-flow";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from '@/context/language-context';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

export function ChatInterface() {
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message based on language
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: t('welcome')
        }
      ]);
    }
  }, [language, t, messages.length]);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Step 1: Detect and handle off-topic queries
      const classification = await handleOffTopicQueries({ query: input, language });
      
      if (classification.isOffTopic) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: classification.response
        }]);
      } else {
        // Step 2: Generate specialized marketing advice
        const advice = await receiveMarketingAdvice({ query: input, language });
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: advice.advice
        }]);
      }
    } catch (error) {
      console.error("Marketing flow error:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: t('error')
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (query: string) => {
    setInput(query);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-5xl mx-auto w-full px-4 sm:px-6 py-4">
      <Card className="flex-1 flex flex-col overflow-hidden border-none shadow-xl bg-background/50 backdrop-blur-sm">
        <div className="px-6 py-4 border-b bg-card/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-headline font-bold text-lg leading-none">{t('title')}</h2>
              <p className="text-xs text-muted-foreground mt-1">Specialized Marketing Expert</p>
            </div>
          </div>
          <Badge variant="outline" className="text-accent border-accent/20 bg-accent/5 hidden sm:flex">
            Results Focused
          </Badge>
        </div>

        <ScrollArea ref={scrollAreaRef} className="flex-1 p-4 sm:p-6 bg-background/30">
          <div className="flex flex-col gap-2">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
            ))}
            {isLoading && (
              <div className="flex w-full gap-4 py-4 animate-pulse">
                <div className="h-10 w-10 rounded-full bg-muted" />
                <div className="chat-bubble-ai w-24 h-12 bg-muted/30" />
              </div>
            )}
          </div>
        </ScrollArea>

        {messages.length < 3 && !isLoading && (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-background/40">
            <Button 
              suppressHydrationWarning
              variant="outline" 
              className="justify-start gap-2 h-auto py-3 text-left border-accent/10 hover:border-accent/40"
              onClick={() => handleQuickAction(t('seoTitle'))}
            >
              <Target className="h-4 w-4 text-accent" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold">{t('seoTitle')}</span>
                <span className="text-[10px] text-muted-foreground">{t('seoDesc')}</span>
              </div>
            </Button>
            <Button 
              suppressHydrationWarning
              variant="outline" 
              className="justify-start gap-2 h-auto py-3 text-left border-accent/10 hover:border-accent/40"
              onClick={() => handleQuickAction(t('launchTitle'))}
            >
              <Megaphone className="h-4 w-4 text-accent" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold">{t('launchTitle')}</span>
                <span className="text-[10px] text-muted-foreground">{t('launchDesc')}</span>
              </div>
            </Button>
          </div>
        )}

        <div className="p-4 sm:p-6 border-t bg-card/50 backdrop-blur-md">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              suppressHydrationWarning
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('inputPlaceholder')}
              className="flex-1 bg-background shadow-inner h-12 border-primary/10 focus-visible:ring-accent"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              size="icon" 
              className="h-12 w-12 rounded-lg bg-primary hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
              disabled={isLoading || !input.trim()}
            >
              <Send className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
          <p className="text-[10px] text-center text-muted-foreground mt-3 uppercase tracking-wider font-medium opacity-60">
            {t('poweredBy')}
          </p>
        </div>
      </Card>
    </div>
  );
}
