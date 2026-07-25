import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Phone } from "lucide-react";
import { useSendChatMessage } from "@workspace/api-client-react";
import { contact } from "@/config/site";
import { Button } from "@/components/ui/button";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', content: string, escalate?: boolean}[]>([
    { role: 'bot', content: "Hi! I'm the OCSE Pal assistant. How can I help you with admissions or general queries?" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  
  const chatMutation = useSendChatMessage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, chatMutation.isPending]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    chatMutation.mutate({
      data: { message: userMessage, sessionId }
    }, {
      onSuccess: (data) => {
        setMessages(prev => [...prev, { 
          role: 'bot', 
          content: data.reply,
          escalate: data.escalate 
        }]);
      },
      onError: () => {
        setMessages(prev => [...prev, { 
          role: 'bot', 
          content: "I'm having trouble connecting right now. Please call our admissions team directly.",
          escalate: true
        }]);
      }
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 hidden lg:flex flex-col items-end">
      {isOpen ? (
        <div className="bg-white border rounded-2xl shadow-xl w-80 sm:w-96 flex flex-col overflow-hidden mb-4 transition-all animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-primary text-white p-4 flex justify-between items-center">
            <div>
              <h3 className="font-semibold font-heading">OCSE Assistant</h3>
              <p className="text-xs text-primary-foreground/80">We typically reply instantly</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors" data-testid="button-close-chat">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 h-80 overflow-y-auto bg-gray-50/50 flex flex-col gap-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`px-4 py-2.5 rounded-2xl text-sm max-w-[85%] ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-sm' 
                    : 'bg-white border text-foreground rounded-tl-sm shadow-sm'
                }`}>
                  {msg.content}
                </div>
                {msg.escalate && (
                  <div className="mt-2 flex gap-2 w-full">
                    <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-[#25D366] text-white text-xs py-2 rounded-lg font-medium hover:bg-[#20b858] transition-colors">
                      WhatsApp Us
                    </a>
                    <a href={contact.callUrl} className="flex-1 text-center bg-primary text-white text-xs py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                      Call Us
                    </a>
                  </div>
                )}
              </div>
            ))}
            
            {chatMutation.isPending && (
              <div className="flex items-start">
                <div className="px-4 py-3 rounded-2xl bg-white border rounded-tl-sm shadow-sm flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 text-sm px-3 py-2 bg-muted rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
              disabled={chatMutation.isPending}
              data-testid="input-chat"
            />
            <Button 
              type="submit" 
              size="icon" 
              className="h-9 w-9 rounded-xl bg-primary hover:bg-primary/90 shrink-0" 
              disabled={!input.trim() || chatMutation.isPending}
              data-testid="button-send-chat"
            >
              <Send size={16} />
            </Button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary text-white h-14 w-14 rounded-full shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
          aria-label="Open chat"
          data-testid="button-open-chat"
        >
          <MessageSquare size={24} />
        </button>
      )}
    </div>
  );
}
