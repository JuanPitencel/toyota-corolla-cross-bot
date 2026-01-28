import React, { useState, useRef, useEffect } from 'react';
import { Send, CircleAlert, BadgeAlert, User } from 'lucide-react';
import malFunctionLamp from '@/assets/malFunctionLamp.png';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';


interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const API_URL = import.meta.env.VITE_API_URL;

const quickActions = [
  { icon: CircleAlert, label: 'Yellow Warning Light', topic: 'What does the Yellow Warning Light mean?', color: '#FBBF24' },
  { icon: CircleAlert, label: 'Red Warning Light', topic: 'What does the Red Warning Light mean?', color: '#EF4444' },
  { icon: BadgeAlert, label: 'ABS Warning Light', topic: 'What does the ABS Warning Light mean?', color: '#1F2937' },
  { icon: null, image: malFunctionLamp, label: 'Mal Function Lamp', topic: 'What does the malfunction indicator lamp mean?', color: null },
];

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m Yuki, your Toyota Corolla Cross Hybrid assistant. I can help you with any questions about your vehicle\'s features, maintenance, or operations. How can I assist you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (messageText?: string) => {
    const text = messageText || input.trim();
    if (!text) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: text,
          collection: 'toyota_corolla_cross',
          top_k: 5,
        }),
      });

      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor');
      }

      const data = await response.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: data.answer,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: 'Sorry, there was an error processing your question. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = (topic: string) => {
    handleSendMessage(topic);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-secondary">
      {/* Chat Messages */}
      <div className="flex-grow-0 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className="flex items-start space-x-3">
            {message.type === 'bot' && (
              <div className="flex-shrink-0 w-20 h-20 rounded-full overflow-hidden">
                <img 
                  src="/toyotaBot-.webp" 
                  alt="Toyota Bot" 
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className={`chat-bubble ${message.type === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}`}>
              <p className="text-sm leading-relaxed">{message.content}</p>
              <span className="text-xs opacity-70 mt-2 block">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            {message.type === 'user' && (
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
            )}
          </div>
        ))}
        
        {isTyping && (
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden">
              <img 
                src="/toyotaBot-.webp" 
                alt="Toyota Bot" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="chat-bubble chat-bubble-bot">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-t bg-card">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Quick Help Topics</h3>
          <div className="grid grid-cols-2 gap-2">
           {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => handleQuickAction(action.topic)}
              className="quick-action-btn text-left flex items-center space-x-2"
            >
              {action.icon ? (
                <action.icon className="w-4 h-4 flex-shrink-0" style={{ color: action.color }} />
              ) : (
                <img src={action.image} alt={action.label} className="w-4 h-4 flex-shrink-0" />
              )}
              <span className="truncate">{action.label}</span>
            </button>
          ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="flex space-x-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your Toyota Corolla Cross Hybrid..."
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 border-border focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <Button
            onClick={() => handleSendMessage()}
            disabled={!input.trim() || isTyping}
            className="gradient-primary shadow-[var(--shadow-chat)] hover:shadow-[var(--shadow-float)] transition-[var(--transition-smooth)]"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
