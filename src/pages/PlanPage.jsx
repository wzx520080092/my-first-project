import { useState } from 'react';
import { ChevronLeft, CalendarDays, Check, Clock, Sparkles } from 'lucide-react';
import { todayTasks } from '../data/mockData';

export default function PlanPage({ onNavigate }) {
  const [tasks, setTasks] = useState(todayTasks);

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  const toggleTask = (taskId) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 z-20 bg-background px-4 py-3 border-b border-border flex items-center justify-between">
        <button onClick={() => onNavigate('/')} className="flex items-center justify-center w-8 h-8 -ml-1 text-foreground">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-[18px] font-semibold text-foreground">学习计划</h1>
        <button className="flex items-center justify-center w-8 h-8 -mr-1 text-foreground" aria-label="日历">
          <CalendarDays className="w-5 h-5" />
        </button>
      </header>

      <section className="px-4 mt-4">
        <div className="bg-card rounded-[18px] p-4 border border-border shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-semibold text-foreground">本周计划</span>
            <span className="text-[12px] text-muted-foreground">7.20 - 7.26</span>
          </div>
          <div className="mt-3">
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div className="rounded-full bg-primary transition-all duration-500" style={{ width: '60%', height: '100%' }}></div>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-[13px] font-medium text-muted-foreground">已完成 9/15 项</span>
              <span className="text-[13px] font-semibold text-primary">60%</span>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex-1 flex flex-col items-center">
              <span className="text-[12px] text-muted-foreground">今日完成</span>
              <span className="text-[15px] font-semibold text-foreground mt-0.5">{completedCount} 项</span>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="flex-1 flex flex-col items-center">
              <span className="text-[12px] text-muted-foreground">本周时长</span>
              <span className="text-[15px] font-semibold text-foreground mt-0.5">4.2h</span>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="flex-1 flex flex-col items-center">
              <span className="text-[12px] text-muted-foreground">连续打卡</span>
              <span className="text-[15px] font-semibold text-foreground mt-0.5">12 天</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-foreground">今日任务</h2>
          <span className="text-[12px] text-muted-foreground">{completedCount}/{totalCount} 已完成</span>
        </div>

        {tasks.map((task) => (
          <div 
            key={task.id} 
            onClick={() => toggleTask(task.id)}
            className="bg-card rounded-[14px] p-3 border border-border mt-2 flex items-center gap-3 cursor-pointer hover:border-primary-tint-2 transition-colors"
          >
            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              task.completed 
                ? 'bg-state-success' 
                : 'border-2 border-border hover:border-primary'
            }`}>
              {task.completed && <Check className="w-4 h-4 text-white" />}
            </div>
            <div className="flex-1 min-w-0">
              <span className={`block text-[14px] font-medium truncate ${
                task.completed ? 'line-through text-muted-foreground' : 'text-foreground'
              }`}>
                {task.title}
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-primary-tint text-primary text-[11px] px-2 h-5 rounded-full inline-flex items-center">{task.subject}</span>
                <span className="inline-flex items-center gap-1 text-[12px] text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {task.duration}
                </span>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="px-4 mt-6">
        <div className="bg-primary-tint rounded-[18px] p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-[14px] bg-primary flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[15px] font-semibold text-foreground">AI 智能生成计划</div>
            <div className="text-[12px] text-muted-foreground mt-0.5">根据你的学习情况定制</div>
          </div>
          <button className="bg-primary text-white rounded-[12px] px-4 h-9 text-[13px] font-semibold shrink-0 hover:bg-primary-strong transition-colors">生成</button>
        </div>
      </section>
    </div>
  );
}
