import { Home, MessageCircle, BookX, Brain, Settings } from 'lucide-react';

const navItems = [
  { key: 'home', label: '首页', icon: Home, path: '/' },
  { key: 'learn', label: '学习', icon: MessageCircle, path: '/chat' },
  { key: 'mistakes', label: '错题', icon: BookX, path: '/mistakes' },
  { key: 'recite', label: '背诵', icon: Brain, path: '/recite' },
  { key: 'settings', label: '设置', icon: Settings, path: '/settings' },
];

export default function BottomNav({ activeKey, onNavigate }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 max-w-[480px] mx-auto bg-card border-t border-border">
      <div className="grid grid-cols-5 h-[64px]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeKey === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 px-1 h-full transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className={`text-[11px] leading-none whitespace-nowrap ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
