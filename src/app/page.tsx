
import { ChatInterface } from "@/components/chat/chat-interface";
import { TrendingUp, Layout } from "lucide-react";
import { LanguageToggleButton } from "@/components/language-toggle-button";
import { ThemeToggleButton } from "@/components/theme-toggle-button";

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col font-body selection:bg-accent/30 selection:text-primary">
      {/* Header */}
      <header className="w-full border-b bg-background/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-md shadow-lg shadow-primary/20">
              <TrendingUp className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-headline font-black tracking-tight text-primary">
              MarketMuse<span className="text-accent">.</span>
            </h1>
          </div>
          <nav className="flex items-center gap-2 sm:gap-6">
            <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">
              <Layout className="h-4 w-4" />
              Dashboard
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <LanguageToggleButton />
              <ThemeToggleButton />
            </div>
          </nav>
        </div>
      </header>

      {/* Main Chat Area */}
      <ChatInterface />

      {/* Footer Info (Hidden on small mobile) */}
      <div className="hidden lg:block fixed left-8 bottom-8 max-w-[200px]">
        <h3 className="text-xs font-bold uppercase tracking-widest text-primary/40 mb-2">Expertise Domains</h3>
        <ul className="text-[10px] space-y-1 text-muted-foreground font-medium">
          <li>• Digital Strategy</li>
          <li>• SEO & Performance</li>
          <li>• Content Marketing</li>
          <li>• Brand Positioning</li>
          <li>• Funnel Optimization</li>
        </ul>
      </div>
    </main>
  );
}
