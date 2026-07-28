import { Flame, Timer, MessageCircle, BookOpen, BookX, Brain, CalendarCheck, FileText, ChevronRight, User } from 'lucide-react';

const features = [
  { id: 'chat', icon: MessageCircle, label: 'AI答疑', path: '/chat' },
  { id: 'points', icon: BookOpen, label: '知识点精讲', path: '/points' },
  { id: 'mistakes', icon: BookX, label: '错题本', path: '/mistakes' },
  { id: 'recite', icon: Brain, label: '背诵专区', path: '/recite' },
  { id: 'plan', icon: CalendarCheck, label: '学习计划', path: '/plan' },
  { id: 'exam', icon: FileText, label: '试卷生成', path: '/exam' },
];

export default function HomePage({ onNavigate }) {
  const today = new Date();
  const dateStr = `${today.getMonth() + 1}月${today.getDate()}日`;
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const weekDay = weekDays[today.getDay()];

  const greeting = today.getHours() < 12 ? '上午好' : today.getHours() < 18 ? '下午好' : '晚上好';

  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 z-20 bg-background px-4 pt-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1 min-w-0">
            <p className="text-[12px] font-medium text-muted-foreground">{dateStr} {weekDay}</p>
            <h1 className="font-display text-[24px] leading-tight text-foreground">{greeting}，小宇同学</h1>
            <p className="text-[14px] text-muted-foreground">今天也要加油哦</p>
          </div>
          <button aria-label="我的" className="shrink-0 w-10 h-10 rounded-full bg-primary-tint flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </button>
        </div>
      </header>

      <section className="px-4 mt-2" aria-label="今日学习进度">
        <div className="bg-card rounded-[18px] p-4 border border-border shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[18px] font-semibold text-foreground">今日学习进度</h2>
            <span className="inline-flex items-center gap-1 px-2.5 h-6 rounded-full bg-primary-tint text-primary text-[12px] font-semibold whitespace-nowrap">
              <Flame className="w-3.5 h-3.5" />
              第 12 天
            </span>
          </div>

          <div className="mt-4">
            <div className="h-2 w-full rounded-full bg-muted overflow-hidden" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100">
              <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: '68%' }}></div>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-[13px] font-medium text-foreground">68% 已完成</span>
              <span className="text-[12px] text-muted-foreground">目标 100%</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5">
            <Timer className="w-4 h-4 text-primary" />
            <span className="text-[14px] text-foreground">已学习 42 分钟</span>
            <span className="text-border mx-0.5">/</span>
            <span className="text-[14px] text-muted-foreground">目标 60 分钟</span>
          </div>

          <div className="mt-4 h-px w-full bg-border"></div>

          <div className="mt-3 flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-[12px] text-muted-foreground">今日题目</span>
              <span className="text-[15px] font-semibold text-foreground">18 道</span>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="flex flex-col">
              <span className="text-[12px] text-muted-foreground">正确率</span>
              <span className="text-[15px] font-semibold text-state-success">83%</span>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="flex flex-col">
              <span className="text-[12px] text-muted-foreground">学习积分</span>
              <span className="text-[15px] font-semibold text-foreground">+120</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 mt-5 pb-6" aria-label="学习功能">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[15px] font-semibold text-foreground">学习功能</h2>
          <button className="inline-flex items-center gap-0.5 text-[12px] text-primary">
            全部
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.path)}
                className="flex flex-col items-center gap-2 p-3 bg-card rounded-[18px] border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-strong)] transition-shadow active:scale-95"
              >
                <span className="w-11 h-11 rounded-full bg-primary-tint flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </span>
                <span className="text-[13px] font-medium text-foreground whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
