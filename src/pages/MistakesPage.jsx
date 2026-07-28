import { useState } from 'react';
import { Search, SlidersHorizontal, Camera, PencilLine, BookOpen, Sigma, Languages, Atom, AlertTriangle, Lightbulb, FileText, Repeat, Layers } from 'lucide-react';
import { mistakes } from '../data/mockData';

const filters = [
  { key: 'all', label: '全部', icon: 'Layers' },
  { key: 'chinese', label: '语文', icon: 'BookOpen' },
  { key: 'math', label: '数学', icon: 'Sigma' },
  { key: 'english', label: '英语', icon: 'Languages' },
  { key: 'physics', label: '物理', icon: 'Atom' },
];

const iconMap = {
  Layers,
  BookOpen,
  Sigma,
  Languages,
  Atom,
};

export default function MistakesPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredMistakes, setFilteredMistakes] = useState(mistakes);

  const handleFilter = (key) => {
    setActiveFilter(key);
    if (key === 'all') {
      setFilteredMistakes(mistakes);
    } else {
      const subjectMap = {
        chinese: '语文',
        math: '数学',
        english: '英语',
        physics: '物理',
      };
      setFilteredMistakes(mistakes.filter(m => m.subject === subjectMap[key]));
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 z-20 bg-card border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex flex-col gap-0.5 min-w-0">
            <h1 className="text-[24px] font-display text-foreground leading-tight">错题本</h1>
            <p className="text-[12px] text-muted-foreground leading-tight">
              共 {mistakes.length} 道 · <span className="text-state-warning">待复习 8 道</span>
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="w-9 h-9 flex items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-primary-tint transition-colors" aria-label="搜索">
              <Search className="w-[18px] h-[18px]" />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-primary-tint transition-colors" aria-label="筛选">
              <SlidersHorizontal className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col gap-4 px-4 pt-4 pb-6">
        <section className="grid grid-cols-2 gap-3" aria-label="录入入口">
          <button className="flex flex-col gap-2 p-4 rounded-[18px] bg-primary-tint border border-primary-tint-2 text-left transition-colors hover:bg-primary-tint-2">
            <span className="w-9 h-9 flex items-center justify-center rounded-[12px] bg-card text-primary shadow-[var(--shadow-card)]">
              <Camera className="w-[18px] h-[18px]" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-foreground leading-tight">拍照录入</span>
              <span className="text-[12px] text-muted-foreground leading-tight">快速识别</span>
            </span>
          </button>
          <button className="flex flex-col gap-2 p-4 rounded-[18px] bg-card border border-border text-left transition-colors hover:border-primary-tint-2">
            <span className="w-9 h-9 flex items-center justify-center rounded-[12px] bg-primary-tint text-primary">
              <PencilLine className="w-[18px] h-[18px]" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-foreground leading-tight">文字录入</span>
              <span className="text-[12px] text-muted-foreground leading-tight">手动添加</span>
            </span>
          </button>
        </section>

        <section aria-label="学科筛选">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
            {filters.map((filter) => {
              const Icon = iconMap[filter.icon];
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  onClick={() => handleFilter(filter.key)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-4 h-8 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'bg-card border border-border text-muted-foreground hover:bg-primary-tint'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {filter.label}
                </button>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-3" aria-label="错题列表">
          {filteredMistakes.map((mistake) => (
            <article key={mistake.id} className="flex flex-col gap-3 p-4 rounded-[18px] bg-card border border-border shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center gap-1 px-2 h-6 rounded-full bg-primary-tint text-primary text-[11px] font-semibold whitespace-nowrap">
                    {mistake.subject === '数学' && <Sigma className="w-3 h-3" />}
                    {mistake.subject === '语文' && <BookOpen className="w-3 h-3" />}
                    {mistake.subject === '英语' && <Languages className="w-3 h-3" />}
                    {mistake.subject === '物理' && <Atom className="w-3 h-3" />}
                    {mistake.subject}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-2 h-6 rounded-full text-[11px] font-medium whitespace-nowrap ${
                    mistake.typeColor === 'warning'
                      ? 'bg-[rgba(232,148,58,0.10)] text-state-warning'
                      : 'bg-[rgba(74,144,217,0.10)] text-state-info'
                  }`}>
                    {mistake.typeColor === 'warning' ? <AlertTriangle className="w-3 h-3" /> : <Lightbulb className="w-3 h-3" />}
                    {mistake.type}
                  </span>
                </div>
                <span className="text-[12px] text-muted-foreground whitespace-nowrap shrink-0">{mistake.date}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="text-[14px] text-foreground leading-relaxed line-clamp-2">{mistake.content}</p>
                <p className="text-[12px] text-muted-foreground leading-relaxed">来源：{mistake.source}</p>
              </div>
              <div className="flex items-center justify-end gap-2 pt-1 border-t border-border">
                <button className="inline-flex items-center gap-1 px-3 h-8 rounded-[12px] border border-primary text-primary text-[12px] font-semibold whitespace-nowrap transition-colors hover:bg-primary-tint">
                  <FileText className="w-3.5 h-3.5" />
                  查看解析
                </button>
                <button className="inline-flex items-center gap-1 px-3 h-8 rounded-[12px] bg-primary text-white text-[12px] font-semibold whitespace-nowrap transition-colors hover:bg-primary-strong">
                  <Repeat className="w-3.5 h-3.5" />
                  变式练习
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
