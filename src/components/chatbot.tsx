'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bot, Send, X, User as UserIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  
  const [hasSubmittedPhone, setHasSubmittedPhone] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const history = [...messages, userMessage];

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ history }),
      });

      if (!response.body) {
        throw new Error('No response body');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let modelResponse = '';
      setMessages((prev) => [...prev, { role: 'model', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        modelResponse += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((msg, index) =>
            index === prev.length - 1
              ? { ...msg, content: modelResponse }
              : msg
          )
        );
      }
    } catch (error) {
      console.error('Error fetching chat response:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          content: 'Sorry, I am having trouble connecting. Please try again later.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.match(/^\d{10}$/)) {
        setHasSubmittedPhone(true);
    } else {
        alert("Please enter a valid 10-digit phone number.");
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="icon"
          className="rounded-full h-16 w-16 shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle chatbot"
        >
          {isOpen ? <X className="h-8 w-8" /> : <Bot className="h-8 w-8" />}
        </Button>
      </div>

      <div
        className={cn(
          'fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm transition-all duration-300',
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        )}
      >
        <Card className="shadow-2xl">
          <CardHeader className="border-b">
            <CardTitle className="flex items-center gap-2">
              <Bot /> Wedding Assistant
            </CardTitle>
            <CardDescription>
              Ask me anything about planning your wedding!
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {!hasSubmittedPhone ? (
                <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-4">Please provide your mobile number to start the chat.</p>
                    <form onSubmit={handlePhoneSubmit} className="space-y-4">
                        <Input 
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="10-digit mobile number"
                            required
                            pattern="\d{10}"
                        />
                        <Button type="submit" className="w-full">Continue to Chat</Button>
                    </form>
                </div>
            ) : (
                <>
                <div ref={chatContainerRef} className="h-80 overflow-y-auto p-4 space-y-4 chatbot-messages">
                    {messages.length === 0 ? (
                        <div className="text-center text-muted-foreground py-8">
                            How can I help you plan your perfect day?
                        </div>
                    ) : (
                        messages.map((message, index) => (
                        <div
                            key={index}
                            className={cn(
                            'flex gap-2 text-sm',
                            message.role === 'user' ? 'justify-end' : 'justify-start'
                            )}
                        >
                            {message.role === 'model' && (
                            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                                <Bot size={20} />
                            </div>
                            )}
                            <div
                            className={cn(
                                'rounded-lg px-3 py-2 max-w-[80%]',
                                message.role === 'user'
                                ? 'bg-secondary text-secondary-foreground'
                                : 'bg-muted'
                            )}
                            >
                            {message.content}
                            </div>
                            {message.role === 'user' && (
                            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground">
                                <UserIcon size={20} />
                            </div>
                            )}
                        </div>
                        ))
                    )}
                    {isLoading && (
                        <div className="flex justify-start">
                             <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                                <Bot size={20} />
                            </div>
                            <div className="rounded-lg px-3 py-2 bg-muted">
                                <div className="typing-indicator">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="border-t p-4">
                <div className="flex gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message..."
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        disabled={isLoading}
                    />
                    <Button onClick={handleSend} disabled={isLoading}>
                        <Send />
                    </Button>
                </div>
                </div>
                </>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
