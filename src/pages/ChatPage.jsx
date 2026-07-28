import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Settings, BookOpen, Sigma, Languages, Atom, Send, Lightbulb } from 'lucide-react';
import { chatMessages } from '../data/mockData';

const subjects = [
  { key: 'chinese', label: '语文', icon: BookOpen },
  { key: 'math', label: '数学', icon: Sigma },
  { key: 'english', label: '英语', icon: Languages },
  { key: 'physics', label: '物理', icon: Atom },
];

function AIIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
      <path d="M9 8.5L7 4.5L11 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M23 8.5L25 4.5L21 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 14C7 9 11 6 16 6C21 6 25 9 25 14V18C25 22 21 25 16 25C11 25 7 22 7 18V14Z" stroke="currentColor" strokeWidth="1.6" fill="white"/>
      <circle cx="12" cy="14" r="2.6" stroke="currentColor" strokeWidth="1.6" fill="white"/>
      <circle cx="12" cy="14" r="1.1" fill="currentColor"/>
      <circle cx="20" cy="14" r="2.6" stroke="currentColor" strokeWidth="1.6" fill="white"/>
      <circle cx="20" cy="14" r="1.1" fill="currentColor"/>
      <path d="M15 18L16 20.5L17 18Z" fill="currentColor"/>
    </svg>
  );
}

export default function ChatPage({ onNavigate }) {
  const [messages, setMessages] = useState(chatMessages);
  const [inputValue, setInputValue] = useState('');
  const [activeSubject, setActiveSubject] = useState('math');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const newMessage = {
      id: messages.length + 1,
      role: 'user',
      content: inputValue,
      subject: subjects.find(s => s.key === activeSubject)?.label || '数学',
    };
    
    setMessages([...messages, newMessage]);
    setInputValue('');

    setTimeout(() => {
      const aiReply = {
        id: messages.length + 2,
        role: 'ai',
        content: '很好的问题！让我来帮你分析一下这个知识点…',
        followUp: '你觉得这个知识点的难点在哪里？',
      };
      setMessages(prev => [...prev, aiReply]);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-20">
      <header className="sticky top-0 z-20 bg-card border-b border-border">
        <div className="flex items-center justify-between h-14 px-2">
          <button onClick={() => onNavigate('/')} className="w-10 h-10 flex items-center justify-center text-muted-foreground" aria-label="返回">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary-tint flex items-center justify-center">
              <AIIcon />
            </div>
            <h1 className="text-[18px] font-semibold tracking-tight text-foreground">智学AI助手</h1>
          </div>
          <button className="w-10 h-10 flex items-center justify-center text-muted-foreground" aria-label="设置">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col gap-4 px-4 py-5 overflow-y-auto">
        <div className="flex items-center justify-center">
          <span className="text-[11px] text-muted-foreground px-3 py-1">今天 · 数学</span>
        </div>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'items-start'} gap-2.5`}
          >
            {message.role === 'ai' && (
              <div className="w-9 h-9 rounded-full bg-primary-tint flex items-center justify-center shrink-0">
                <AIIcon />
              </div>
            )}
            
            <div className={`flex flex-col gap-2 max-w-[78%] ${message.role === 'user' ? 'items-end' : ''}`}>
              <div
                className={`px-4 py-3 rounded-[18px] text-[14px] leading-[1.6] ${
                  message.role === 'user'
                    ? 'rounded-tr-sm bg-primary text-white'
                    : 'rounded-tl-sm bg-muted text-foreground'
                }`}
              >
                {message.content}
              </div>

              {message.role === 'ai' && message.followUp && (
                <div className="flex items-center gap-3 bg-primary-tint border-l-[3px] border-primary rounded-[12px] px-4 py-3">
                  <Lightbulb className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-[13px] leading-[1.5] text-foreground flex-1">{message.followUp}</span>
                  <button className="text-primary">
                    <ChevronLeft className="w-4 h-4 rotate-180" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        <div ref={messagesEndRef} />
      </div>

      <div className="sticky bottom-[64px] bg-card border-t border-border shadow-[0_-4px_16px_rgba(27,42,65,0.06)]">
        <div className="px-4 pt-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {subjects.map((subject) => {
              const Icon = subject.icon;
              const isActive = activeSubject === subject.key;
              return (
                <button
                  key={subject.key}
                  onClick={() => setActiveSubject(subject.key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'border border-border bg-card text-foreground hover:bg-primary-tint'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{subject.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="px-4 py-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入问题…"
              className="flex-1 h-11 px-4 rounded-[18px] bg-input border border-border text-[14px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-tint-2 transition-all"
            />
            <button
              onClick={handleSend}
              className="w-11 h-11 shrink-0 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-strong transition-colors"
              aria-label="发送"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
