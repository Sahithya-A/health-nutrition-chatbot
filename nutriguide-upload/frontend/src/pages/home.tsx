import React, { useState, useRef, useEffect } from "react";
import { Leaf, Send, Info, Droplets, Activity, Moon, Brain, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useChat, MessageState } from "@/hooks/use-chat";
import { cn } from "@/lib/utils";

// Helper to format markdown-like text from chatbot
function FormattedText({ text }: { text: string }) {
  const parts = text.split(/(\*\*.*?\*\*|\n• .*)/g);
  
  return (
    <div className="space-y-3 leading-relaxed">
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('\n• ')) {
          return (
            <ul key={i} className="list-disc pl-5 my-1 space-y-1">
              <li>{part.slice(3)}</li>
            </ul>
          );
        }
        if (part === '\n' || part === '\n\n') {
          return <br key={i} />;
        }
        return <span key={i}>{part.replace(/\n/g, '')}</span>;
      })}
    </div>
  );
}

function BmiCalculator({ 
  onCalculate 
}: { 
  onCalculate: (weight: number, height: number) => void 
}) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight && height) {
      onCalculate(parseFloat(weight), parseFloat(height));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-3 bg-card p-4 rounded-xl border border-border shadow-sm">
      <h4 className="font-medium text-foreground text-sm flex items-center gap-2">
        <Activity className="w-4 h-4 text-primary" /> BMI Calculator
      </h4>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground ml-1">Weight (kg)</label>
          <Input 
            type="number" 
            placeholder="e.g. 65" 
            value={weight} 
            onChange={(e) => setWeight(e.target.value)}
            className="bg-background"
            required
            min="20"
            max="300"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground ml-1">Height (cm)</label>
          <Input 
            type="number" 
            placeholder="e.g. 170" 
            value={height} 
            onChange={(e) => setHeight(e.target.value)}
            className="bg-background"
            required
            min="50"
            max="250"
          />
        </div>
      </div>
      <Button type="submit" className="w-full mt-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg">
        Calculate BMI
      </Button>
    </form>
  );
}

function BmiGauge({ result }: { result: MessageState['bmiResult'] }) {
  if (!result) return null;
  
  const { bmi, category, description } = result;
  
  // Calculate position percentage (clamped between 15 and 40 for visual scale)
  const percent = Math.min(Math.max((bmi - 15) / (40 - 15) * 100, 0), 100);
  
  let colorClass = "bg-green-500";
  let textColorClass = "text-green-700 dark:text-green-400";
  if (category === "Underweight" || category === "Overweight") {
    colorClass = "bg-amber-500";
    textColorClass = "text-amber-700 dark:text-amber-400";
  } else if (category === "Obese") {
    colorClass = "bg-red-500";
    textColorClass = "text-red-700 dark:text-red-400";
  }

  return (
    <div className="mt-4 bg-background p-4 rounded-xl border border-border space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">Your BMI Result</p>
          <div className="flex items-baseline gap-2">
            <span className={cn("text-3xl font-bold tracking-tight", textColorClass)}>{bmi}</span>
            <span className={cn("text-sm font-medium px-2 py-0.5 rounded-full bg-opacity-20 border", colorClass.replace('bg-', 'bg-').replace('500', '500/10'), colorClass.replace('bg-', 'border-').replace('500', '500/20'), textColorClass)}>
              {category}
            </span>
          </div>
        </div>
      </div>
      
      <div className="space-y-1 relative pt-2">
        <div className="h-3 w-full bg-muted rounded-full flex overflow-hidden">
          <div className="h-full bg-amber-400" style={{ width: '18.5%' }} />
          <div className="h-full bg-green-500" style={{ width: '26%' }} />
          <div className="h-full bg-amber-500" style={{ width: '20%' }} />
          <div className="h-full bg-red-500" style={{ width: '35.5%' }} />
        </div>
        <div 
          className="absolute top-0 -ml-2 w-4 h-4 rounded-full border-2 border-background bg-foreground shadow-sm transition-all duration-700 ease-out"
          style={{ left: `${percent}%` }}
        />
        <div className="flex justify-between text-[10px] text-muted-foreground font-medium pt-1 px-1">
          <span>15</span>
          <span>18.5</span>
          <span>25</span>
          <span>30</span>
          <span>40+</span>
        </div>
      </div>
      
      <p className="text-sm pt-2 border-t border-border mt-3">{description}</p>
    </div>
  );
}

export default function Home() {
  const { messages, isTyping, sendMessage, submitBmi, QUICK_PROMPTS } = useChat();
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (inputValue.trim()) {
      sendMessage(inputValue);
      setInputValue("");
    }
  };

  const isGoodbye = messages.length > 0 && messages[messages.length - 1].text.includes("Goodbye");

  const topics = [
    { icon: <Activity className="w-4 h-4" />, label: "BMI & Weight" },
    { icon: <Leaf className="w-4 h-4" />, label: "Nutrition" },
    { icon: <Droplets className="w-4 h-4" />, label: "Hydration" },
    { icon: <Activity className="w-4 h-4" />, label: "Exercise" },
    { icon: <Moon className="w-4 h-4" />, label: "Sleep" },
    { icon: <Brain className="w-4 h-4" />, label: "Stress" },
  ];

  return (
    <div className="flex h-[100dvh] w-full bg-background font-sans overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className={cn(
        "fixed md:static inset-y-0 left-0 z-40 w-72 bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 ease-in-out flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-sm">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-sidebar-foreground tracking-tight">NutriGuide</h1>
              <p className="text-xs text-muted-foreground font-medium">Your personal health companion</p>
            </div>
          </div>

          <div className="space-y-6 flex-1">
            <div>
              <h3 className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-3">Topics Covered</h3>
              <ul className="space-y-1">
                {topics.map((topic, i) => (
                  <li key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors">
                    <span className="text-primary">{topic.icon}</span>
                    {topic.label}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-card p-4 rounded-xl border border-card-border shadow-sm mt-auto">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-xs text-card-foreground leading-relaxed">
                  NutriGuide provides general wellness information and is not a substitute for professional medical advice.
                </p>
              </div>
            </div>
          </div>
          
          <div className="pt-6 mt-6 border-t border-sidebar-border text-center">
            <p className="text-xs font-medium text-muted-foreground flex items-center justify-center gap-1.5">
              Powered by wellness <Leaf className="w-3 h-3 text-primary" />
            </p>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20 shrink-0">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden -ml-2 text-foreground"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                <Leaf className="w-4.5 h-4.5 text-primary" />
              </div>
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background"></div>
            </div>
            <div>
              <h2 className="font-semibold text-sm sm:text-base text-foreground">NutriGuide Bot</h2>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block"></span> Online
              </p>
            </div>
          </div>
        </header>

        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 sm:p-6 pb-32 sm:pb-40 space-y-6"
        >
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={cn(
                "flex max-w-[85%] sm:max-w-[75%] animate-in fade-in slide-in-from-bottom-2 duration-300",
                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full shrink-0 flex items-center justify-center mt-auto mb-1 mx-2",
                msg.role === "user" ? "bg-accent/20" : "bg-primary text-primary-foreground shadow-sm"
              )}>
                {msg.role === "user" ? (
                  <span className="text-xs font-bold text-accent-foreground">ME</span>
                ) : (
                  <Leaf className="w-4 h-4" />
                )}
              </div>
              
              <div className="flex flex-col gap-1 min-w-0">
                <div className={cn(
                  "p-3.5 sm:p-4 rounded-2xl shadow-sm relative text-[15px]",
                  msg.role === "user" 
                    ? "bg-accent text-accent-foreground rounded-br-sm ml-8" 
                    : "bg-card text-card-foreground rounded-bl-sm border border-border mr-8"
                )}>
                  {msg.role === "bot" ? (
                    <FormattedText text={msg.text} />
                  ) : (
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  )}
                  
                  {msg.isBmiPrompt && (
                    <BmiCalculator onCalculate={(w, h) => submitBmi(w, h, msg.id)} />
                  )}
                  
                  {msg.bmiResult && (
                    <BmiGauge result={msg.bmiResult} />
                  )}
                </div>
                <span className={cn(
                  "text-[10px] font-medium text-muted-foreground px-1",
                  msg.role === "user" ? "text-right" : "text-left"
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex max-w-[80%] mr-auto animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center mt-auto mb-1 mx-2 bg-primary text-primary-foreground shadow-sm">
                <Leaf className="w-4 h-4" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-bl-sm p-4 mr-8 shadow-sm flex items-center gap-1.5 h-[52px]">
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-[typing_1.4s_infinite_ease-in-out_0.2s]"></div>
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-[typing_1.4s_infinite_ease-in-out_0.4s]"></div>
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-[typing_1.4s_infinite_ease-in-out_0.6s]"></div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background via-background to-transparent pt-10 pb-4 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto flex flex-col gap-3">
            {/* Quick Prompts */}
            <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 gap-2 scrollbar-none snap-x mask-fade-edges">
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => !isGoodbye && sendMessage(prompt.value)}
                  disabled={isGoodbye}
                  className="snap-start shrink-0 whitespace-nowrap bg-background/80 backdrop-blur border border-border hover:border-primary/40 hover:bg-card text-foreground px-3.5 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-sm"
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            {/* Input form */}
            <form 
              onSubmit={handleSend}
              className="flex items-center gap-2 bg-card p-2 rounded-full border border-border shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all duration-300"
            >
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about diet, exercise, sleep..."
                className="flex-1 bg-transparent border-0 focus-visible:ring-0 shadow-none px-4 h-11 text-base placeholder:text-muted-foreground/70"
                disabled={isGoodbye}
              />
              <Button 
                type="submit" 
                size="icon"
                disabled={!inputValue.trim() || isGoodbye}
                className={cn(
                  "w-11 h-11 rounded-full shrink-0 transition-all duration-300 group",
                  inputValue.trim() ? "bg-primary text-primary-foreground hover:bg-primary hover:shadow-[0_0_15px_rgba(var(--primary),0.4)]" : "bg-muted text-muted-foreground"
                )}
              >
                <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
