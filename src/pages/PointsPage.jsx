import { useState } from 'react';
import { ChevronLeft, Search, ChevronRight, PlayCircle } from 'lucide-react';
import { knowledgePoints, featuredLessons } from '../data/mockData';

const subjects = ['全部', '数学', '语文', '英语', '物理', '化学'];

export default function PointsPage({ onNavigate }) {
  const [activeSubject, setActiveSubject] = useState('数学');

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-state-success text-state-success';
    if (progress >= 60) return 'bg-state-warning text-state-warning';
    return 'bg-state-error text-state-error';
  };

  return (
    <div className="min-h-screen flex flex-col pb-20">
      <header className="sticky top-0 z-20 bg-background px-4 py-3 border-b border-border flex items-center justify-between">
        <button onClick={() => onNavigate('/')} className="w-9 h-9 flex items-center justify-center rounded-full text-foreground active:bg-muted">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="flex-1 text-center text-[18px] font-semibold text-foreground">知识点精讲</h1>
        <button className="w-9 h-9 flex items-center justify-center rounded-full text-foreground active:bg-muted">
          <Search className="w-5 h-5" />
        </button>
      </header>

      <div className="px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
        {subjects.map((subject) => (
          <button
            key={subject}
            onClick={() => setActiveSubject(subject)}
            className={`rounded-full px-4 h-9 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeSubject === subject
                ? 'bg-primary text-background-pure'
                : 'bg-card text-muted-foreground border border-border hover:bg-primary-tint'
            }`}
          >
            {subject}
          </button>
        ))}
      </div>

      <section className="px-4 mt-2 flex-1">
        <div className="flex items-center gap-2">
          <h2 className="text-[15px] font-semibold text-foreground">我的知识点</h2>
          <span className="text-[12px] text-muted-foreground">{knowledgePoints.length} 个</span>
        </div>

        {knowledgePoints.map((point) => (
          <div key={point.id} className="bg-card rounded-[18px] p-4 border border-border shadow-[var(--shadow-card)] mt-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-foreground">{point.title}</h3>
              <span className="bg-primary-tint text-primary text-[11px] px-2 h-5 rounded-full inline-flex items-center">{point.chapter}</span>
            </div>
            <p className="text-[13px] text-muted-foreground mt-1">{point.description}</p>
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[12px] text-muted-foreground">掌握度</span>
                <span className={`text-[12px] font-semibold ${getProgressColor(point.progress).split(' ')[1]}`}>{point.progress}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div className={`h-full rounded-full ${getProgressColor(point.progress).split(' ')[0]} transition-all duration-500`} style={{ width: `${point.progress}%` }}></div>
              </div>
            </div>
            <div className="flex gap-2 justify-end mt-3">
              <button className="bg-primary text-background-pure rounded-[12px] px-3 h-8 text-[12px] font-medium hover:bg-primary-strong transition-colors">开始精讲</button>
              <button className="border border-border text-foreground rounded-[12px] px-3 h-8 text-[12px] font-medium hover:bg-muted transition-colors">做练习</button>
            </div>
          </div>
        ))}
      </section>

      <section className="px-4 mt-6 pb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-foreground">精选讲解</h2>
          <button className="flex items-center gap-0.5 text-[12px] text-primary">
            查看全部
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {featuredLessons.map((lesson) => (
          <div key={lesson.id} className="bg-primary-tint rounded-[18px] p-4 mt-3">
            <span className="bg-background-pure text-primary text-[11px] px-2 h-5 rounded-full inline-flex items-center">名师讲解</span>
            <h3 className="text-[15px] font-semibold text-foreground mt-2">{lesson.title}</h3>
            <p className="text-[13px] text-muted-foreground mt-1">平移、对称与缩放，一节课吃透核心技巧</p>
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-1.5">
                <PlayCircle className="w-4 h-4 text-muted-foreground" />
                <span className="text-[12px] text-muted-foreground">{lesson.duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-primary text-background-pure text-[10px] font-medium inline-flex items-center justify-center">{lesson.teacherInitial}</div>
                <span className="text-[12px] text-foreground">{lesson.teacher}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
