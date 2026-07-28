import { useState } from 'react';
import { ChevronLeft, BarChart2, Eye, Headphones, PenTool, ArrowRight, Clock, BookOpen, ChevronRight } from 'lucide-react';
import { reciteRecords } from '../data/mockData';

const reciteModes = [
  { id: 'view', icon: Eye, label: '看词背诵', count: '10 词' },
  { id: 'listen', icon: Headphones, label: '听写模式', count: '8 词' },
  { id: 'write', icon: PenTool, label: '默写模式', count: '15 词' },
];

export default function RecitePage({ onNavigate }) {
  const [activeMode, setActiveMode] = useState(null);

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-state-success';
    if (score >= 60) return 'text-state-warning';
    return 'text-state-error';
  };

  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 z-20 bg-background px-4 py-3 border-b border-border flex items-center justify-between">
        <button onClick={() => onNavigate('/')} className="w-9 h-9 flex items-center justify-center text-foreground">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-[18px] font-semibold text-foreground">背诵专区</h1>
        <button className="w-9 h-9 flex items-center justify-center text-foreground">
          <BarChart2 className="w-5 h-5" />
        </button>
      </header>

      <section className="px-4 mt-4">
        <div className="bg-primary rounded-[18px] p-5 shadow-[var(--shadow-card-strong)]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-white/80">今日背诵任务</span>
            <span className="bg-white/20 text-white text-[11px] px-2 h-5 rounded-full inline-flex items-center">进行中</span>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <div className="w-20 h-20 rounded-full flex items-center justify-center shrink-0" style={{ background: 'conic-gradient(var(--color-background) 0% 35%, rgba(255,255,255,0.3) 35% 100%)' }}>
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                <span className="text-[18px] font-bold text-white">35%</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[16px] font-semibold text-white">《岳阳楼记》背诵</div>
              <div className="text-[12px] text-white/70 mt-1">语文 · 第三单元</div>
              <div className="flex items-center gap-1 mt-2 text-[12px] text-white/80">
                <Clock className="w-3.5 h-3.5" />
                <span>剩余 8 段</span>
              </div>
            </div>
          </div>

          <button className="bg-white text-primary rounded-[12px] h-10 text-[13px] font-semibold w-full mt-4 flex items-center justify-center gap-1 hover:bg-background-pure transition-colors">
            <span>继续背诵</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <section className="px-4 mt-6">
        <h2 className="text-[15px] font-semibold text-foreground">背诵模式</h2>
        <div className="grid grid-cols-3 gap-3 mt-3">
          {reciteModes.map((mode) => {
            const Icon = mode.icon;
            const isActive = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setActiveMode(isActive ? null : mode.id)}
                className={`bg-card rounded-[18px] p-3 border shadow-[var(--shadow-card)] flex flex-col items-center gap-2 transition-all ${
                  isActive 
                    ? 'border-primary bg-primary-tint' 
                    : 'border-border hover:border-primary-tint-2'
                }`}
              >
                <div className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  isActive ? 'bg-primary text-white' : 'bg-primary-tint text-primary'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-[12px] font-medium text-foreground">{mode.label}</div>
                <div className="text-[11px] text-muted-foreground">{mode.count}</div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-4 mt-6 pb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-foreground">近期背诵记录</h2>
          <button className="flex items-center gap-0.5 text-[12px] text-primary">
            <span>查看全部</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {reciteRecords.map((record) => (
          <div key={record.id} className="bg-card rounded-[14px] p-3 border border-border mt-2 flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-primary-tint flex items-center justify-center text-primary shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-medium text-foreground">{record.title}</div>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-primary-tint text-primary text-[11px] px-2 h-5 rounded-full inline-flex items-center">{record.subject}</span>
                <span className="text-[12px] text-muted-foreground">{record.date}</span>
              </div>
            </div>
            <div className={`text-[15px] font-semibold shrink-0 ${getScoreColor(record.score)}`}>{record.score}分</div>
          </div>
        ))}
      </section>
    </div>
  );
}
