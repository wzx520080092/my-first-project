import { useState } from 'react';
import { ChevronLeft, Bell, Moon, Volume2, Shield, HelpCircle, Info, User, ChevronRight } from 'lucide-react';

const settingGroups = [
  {
    title: '学习设置',
    items: [
      { id: 'daily-reminder', label: '每日提醒', icon: Bell, type: 'toggle', default: true },
      { id: 'night-mode', label: '夜间模式', icon: Moon, type: 'toggle', default: false },
      { id: 'sound', label: '答题音效', icon: Volume2, type: 'toggle', default: true },
    ],
  },
  {
    title: '账号安全',
    items: [
      { id: 'profile', label: '个人资料', icon: User, type: 'link' },
      { id: 'password', label: '修改密码', icon: Shield, type: 'link' },
    ],
  },
  {
    title: '帮助与反馈',
    items: [
      { id: 'help', label: '使用帮助', icon: HelpCircle, type: 'link' },
      { id: 'feedback', label: '意见反馈', icon: Info, type: 'link' },
    ],
  },
];

export default function SettingsPage({ onNavigate }) {
  const [toggles, setToggles] = useState({
    'daily-reminder': true,
    'night-mode': false,
    'sound': true,
  });

  const toggleSwitch = (id) => {
    setToggles(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 z-20 bg-background px-4 py-3 border-b border-border flex items-center justify-between">
        <button onClick={() => onNavigate('/')} className="w-9 h-9 flex items-center justify-center text-foreground">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-[18px] font-semibold text-foreground">设置管控</h1>
        <div className="w-9 h-9"></div>
      </header>

      <section className="px-4 mt-4">
        <div className="bg-primary rounded-[18px] p-4 shadow-[var(--shadow-card-strong)]">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
              <User className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[16px] font-semibold text-white">小宇同学</div>
              <div className="text-[13px] text-white/70 mt-0.5">八年级 · 数学成绩优秀</div>
            </div>
            <button className="bg-white/20 text-white rounded-[12px] px-4 h-9 text-[13px] font-semibold hover:bg-white/30 transition-colors">
              编辑资料
            </button>
          </div>
        </div>
      </section>

      {settingGroups.map((group) => (
        <section key={group.title} className="px-4 mt-5">
          <h2 className="text-[14px] font-semibold text-muted-foreground mb-2">{group.title}</h2>
          <div className="bg-card rounded-[18px] border border-border overflow-hidden">
            {group.items.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 px-4 py-3.5 ${
                    index !== group.items.length - 1 ? 'border-b border-border' : ''
                  }`}
                >
                  <div className="w-9 h-9 rounded-[12px] bg-primary-tint flex items-center justify-center text-primary shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <span className="flex-1 text-[14px] text-foreground">{item.label}</span>
                  {item.type === 'toggle' ? (
                    <button
                      onClick={() => toggleSwitch(item.id)}
                      className="zx-toggle"
                      data-on={toggles[item.id]}
                      aria-label={item.label}
                    />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <section className="px-4 mt-5 pb-6">
        <div className="bg-card rounded-[18px] border border-border overflow-hidden">
          <div className="px-4 py-3.5 flex items-center justify-center gap-2">
            <span className="text-[13px] text-muted-foreground">智学AI助手</span>
            <span className="text-[13px] text-muted-foreground">v1.0.0</span>
          </div>
        </div>
      </section>
    </div>
  );
}