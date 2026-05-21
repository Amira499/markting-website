import React from 'react';
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sparkles, User } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export function ChatMessage({ role, content }: ChatMessageProps) {
  const isAssistant = role === 'assistant';
  const museAvatar = PlaceHolderImages.find(img => img.id === 'market-muse-avatar');

  return (
    <div className={cn(
      "flex w-full gap-4 py-4 animate-message",
      isAssistant ? "justify-start" : "flex-row-reverse justify-start"
    )}>
      <Avatar className={cn(
        "h-10 w-10 border-2",
        isAssistant ? "border-accent/30" : "border-primary/20"
      )}>
        {isAssistant ? (
          <>
            <AvatarImage src={museAvatar?.imageUrl} alt="MarketMuse" />
            <AvatarFallback className="bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </AvatarFallback>
          </>
        ) : (
          <AvatarFallback className="bg-muted text-muted-foreground">
            <User className="h-5 w-5" />
          </AvatarFallback>
        )}
      </Avatar>
      
      <div className={cn(
        "max-w-[85%] sm:max-w-[70%]",
        isAssistant ? "chat-bubble-ai" : "chat-bubble-user"
      )}>
        <div className="text-sm sm:text-base whitespace-pre-wrap leading-relaxed">
          {content}
        </div>
      </div>
    </div>
  );
}