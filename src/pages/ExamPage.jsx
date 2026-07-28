import { useState } from 'react';
import { ChevronLeft, History, ChevronDown, X, Plus, Sparkles, FileText, Clock, Calendar } from 'lucide-react';
import { examHistory, examConfigs } from '../data/mockData';

export default function ExamPage({ onNavigate }) {
  const [selectedSubject, setSelectedSubject] = useState('数学');
  const [selectedGrade, setSelectedGrade] = useState('八年级');
  const [selectedCount, setSelectedCount] = useState('20 题');
  const [selectedDifficulty, setSelectedDifficulty] = useState('中等');
  const [selectedPoints, setSelectedPoints] = useState(examConfigs.knowledgePoints);

  const removePoint = (point) => {
    setSelectedPoints(prev => prev.filter(p => p !== point));
  };

  const getStatusColor = (status) => {
    return status === 'completed' ? 'text-state-success' : 'text-state-warning';
  };

  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 z-20 bg-background px-4 py-3 border-b border-border">
        <div className="flex items-center justify-between">
          <button onClick={() => onNavigate('/')} aria-label="返回首页" className="w-9 h-9 -ml-1 flex items-center justify-center text-foreground">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[18px] font-semibold text-foreground">试卷生成</h1>
          <button aria-label="生成历史" className="w-9 h-9 -mr-1 flex items-center justify-center text-foreground">
            <History className="w-5 h-5" />
          </button>
        </div>
      </header>

      <section className="px-4 mt-4" aria-label="生成配置">
        <div className="bg-card rounded-[18px] p-4 border border-border shadow-[var(--shadow-card)]">
          <h2 className="text-[16px] font-semibold text-foreground">生成配置</h2>

          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[13px] text-muted-foreground">学科</span>
            <div className="flex gap-2 flex-wrap justify-end">
              {examConfigs.subjects.map((subject) => (
                <button
                  key={subject}
                  onClick={() => setSelectedSubject(subject)}
                  className={`rounded-full px-3 h-7 text-[12px] inline-flex items-center transition-colors ${
                    selectedSubject === subject
                      ? 'bg-primary text-white'
                      : 'border border-border text-muted-foreground hover:bg-primary-tint'
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-border my-3"></div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] text-muted-foreground">年级</span>
            <button className="bg-input text-foreground rounded-[12px] px-3 h-8 text-[13px] inline-flex items-center gap-1 hover:bg-primary-tint transition-colors">
              {selectedGrade}
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          <div className="h-px bg-border my-3"></div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] text-muted-foreground">题量</span>
            <button className="bg-input text-foreground rounded-[12px] px-3 h-8 text-[13px] inline-flex items-center gap-1 hover:bg-primary-tint transition-colors">
              {selectedCount}
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          <div className="h-px bg-border my-3"></div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] text-muted-foreground">难度</span>
            <div className="flex gap-2">
              {examConfigs.difficulties.map((difficulty) => (
                <button
                  key={difficulty}
                  onClick={() => setSelectedDifficulty(difficulty)}
                  className={`rounded-full px-3 h-7 text-[12px] inline-flex items-center transition-colors ${
                    selectedDifficulty === difficulty
                      ? 'bg-primary text-white'
                      : 'border border-border text-muted-foreground hover:bg-primary-tint'
                  }`}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-border my-3"></div>

          <div>
            <span className="text-[13px] text-muted-foreground">知识点范围</span>
            <div className="mt-2 flex gap-2 flex-wrap">
              {selectedPoints.map((point) => (
                <span key={point} className="bg-primary-tint text-primary text-[12px] px-2.5 h-7 rounded-full inline-flex items-center gap-1">
                  {point}
                  <button onClick={() => removePoint(point)}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              <button className="border border-dashed border-border text-muted-foreground text-[12px] px-2.5 h-7 rounded-full inline-flex items-center gap-1 hover:border-primary hover:text-primary transition-colors">
                <Plus className="w-3 h-3" />
                添加
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="px-4 mt-5">
        <button className="w-full bg-primary text-white rounded-[14px] h-12 text-[15px] font-semibold shadow-[var(--shadow-card-strong)] flex items-center justify-center gap-2 hover:bg-primary-strong transition-colors">
          <Sparkles className="w-5 h-5" />
          一键生成试卷
        </button>
      </div>

      <section className="px-4 mt-6 pb-6" aria-label="历史试卷">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[15px] font-semibold text-foreground">历史试卷</h2>
          <button className="inline-flex items-center gap-0.5 text-[12px] text-primary">
            查看全部
            <ChevronDown className="w-3.5 h-3.5 rotate-[-90deg]" />
          </button>
        </div>

        {examHistory.map((exam) => (
          <div key={exam.id} className="bg-card rounded-[14px] p-3 border border-border mt-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-medium text-foreground truncate">{exam.title}</span>
              <span className={`bg-primary-tint ${getStatusColor(exam.status)} text-[11px] px-2 h-5 rounded-full inline-flex items-center whitespace-nowrap`}>
                {exam.status === 'completed' ? '已完成' : '未完成'}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3 text-muted-foreground">
              <span className="inline-flex items-center gap-1 text-[12px]">
                <FileText className="w-3.5 h-3.5" />
                {exam.questions}
              </span>
              <span className="inline-flex items-center gap-1 text-[12px]">
                <Clock className="w-3.5 h-3.5" />
                {exam.duration}
              </span>
              <span className="inline-flex items-center gap-1 text-[12px]">
                <Calendar className="w-3.5 h-3.5" />
                {exam.date}
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
